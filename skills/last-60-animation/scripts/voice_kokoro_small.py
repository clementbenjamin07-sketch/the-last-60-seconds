"""Kokoro voice adapter for The Last 60 Seconds — drop-in replacement for
scripts/voice.py (ElevenLabs), written to the same contract.

What it does
------------
1. Reads src/episodes/<slug>/episode.json (script, gaps, voice.kokoro)
2. Generates narration with Kokoro-82M (Apache-2.0, no key, no card, CPU)
3. Times every word with faster-whisper (word_timestamps=True)
4. Maps Whisper's heard words back onto the *script* words — never trust
   Whisper's transcript as the script. Handles "sixty-nine" heard as
   "sixty nine", and interpolates a word Whisper missed entirely.
5. Re-applies the kit's pause-tightening rules, so plan.py sees exactly the
   words.json schema it already expects:
       [{"w": "July", "s": 0.120, "e": 0.480, "p": ""}, ...]
   where "p" is the punctuation *after* the word, from the script.
6. Writes public/<slug>/voice_raw.wav, public/<slug>/voice.wav,
   src/episodes/<slug>/words.json and out/<slug>/words_raw.json.
   Re-running unchanged text reuses the cached take (same hash idea as
   voice.py, extended with voice name + speed).

Status: written 2026-12-08, NOT yet run. Test it on apollo-11 first —
see KOKORO-PLAN.md in this folder — before wiring it into the
GitHub Actions workflow. It must run from the studio folder, like voice.py.

Install (GitHub Actions / local venv, Python 3.10-3.12):
    pip install "kokoro>=0.9.4" soundfile faster-whisper
    sudo apt-get install -y espeak-ng ffmpeg
    # CPU-only torch keeps the install small; install it before kokoro:
    #   pip install torch --index-url https://download.pytorch.org/whl/cpu

episode.json — add under "voice":
    "voice": {"kokoro": {"voice": "af_heart", "speed": 1.0, "lang": "a"}}
Audition first: af_heart (US female, grade A in Kokoro samples) and
bm_george (British male, the kit's suggestion). The Archivist has no
fixed gender in the kit, so pick on tone: calm, exact, urgent — not a
trailer shout. Record the choice in episode.json, not in this file.
"""

import difflib
import hashlib
import json
import os
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

# wi.py lives in the same scripts/ folder as voice.py and provides the
# studio paths, episode loader, wav helpers and the 44.1 kHz sample rate.
from wi import SR, decode, ep_dir, load_episode, load_json, out_dir, pub_dir, save_json, write_wav

slug = sys.argv[1]
force = "--force" in sys.argv
ep = load_episode(slug)

K = {"voice": "af_heart", "speed": 1.0, "lang": "a"}
K.update(ep.get("voice", {}).get("kokoro", {}))
text = " ".join(b["text"].strip() for b in ep["script"])
sig = hashlib.sha1(json.dumps([text, K], sort_keys=True).encode()).hexdigest()[:12]

raw_wav = pub_dir(slug) / "voice_raw.wav"
raw_words = out_dir(slug) / "words_raw.json"
meta = load_json(out_dir(slug) / "voice_meta.json", {})

if force or meta.get("sig") != sig or not raw_wav.exists() or not raw_words.exists():
    if raw_wav.exists():
        # SMALL-MODEL RE-ALIGNMENT ONLY (v2.6): reuse the existing
        # Kokoro take; do not regenerate audio. y24 is only used for
        # the duration print at the end of this block.
        y24, _ = sf.read(str(raw_wav), dtype="float32")
        print(f"Reusing existing raw take: {len(y24) / 24000:.2f} s (no Kokoro regeneration)")
    else:
        from kokoro import KModel, KPipeline

        print(f"{len(text)} characters to Kokoro-82M (voice {K['voice']}, speed {K['speed']})")
        model_dir = os.environ.get("KOKORO_MODEL_DIR")
        if model_dir:
            # Production pin: the workflow downloads Kokoro-82M at the
            # verified commit into this folder. Load config, weights and
            # the voice pack from those local files only, so an upstream
            # update cannot silently change the approved voice. Voice
            # name and speed still come from episode.json, unchanged.
            root = Path(model_dir)
            required = [root / "config.json", root / "kokoro-v1_0.pth",
                        root / "voices" / f"{K['voice']}.pt"]
            missing = [str(p) for p in required if not p.is_file()]
            if missing:
                raise SystemExit(f"Pinned Kokoro files missing: {missing}")
            model = KModel(repo_id="hexgrad/Kokoro-82M",
                           config=str(required[0]), model=str(required[1]))
            pipeline = KPipeline(lang_code=K["lang"],
                                 repo_id="hexgrad/Kokoro-82M", model=model)
            voice_arg = str(required[2])
        else:
            pipeline = KPipeline(lang_code=K["lang"])
            voice_arg = K["voice"]
        chunks = []
        for _, _, audio in pipeline(text, voice=voice_arg, speed=K["speed"]):
            chunks.append(np.asarray(audio, dtype=np.float32))
        y24 = np.concatenate(chunks) if chunks else np.zeros(0, dtype=np.float32)
        # Kokoro outputs 24 kHz; the kit pipeline is 44.1 kHz.
        sf.write(str(raw_wav), y24, 24000)

    # --- forced alignment, via faster-whisper listening to the take ---
    from faster_whisper import WhisperModel

    # "base" on CPU is the tested sweet spot for a 20 s take: in an
    # independent Kokoro + faster-whisper test (base, CPU) the median
    # word-start difference vs Kokoro's own timings was 32 ms — about
    # one frame at 30 fps — 88% of words within 100 ms, 98% within
    # 250 ms. "small" hears unusual names better and costs more time.
    model = WhisperModel("small", device="cpu", compute_type="int8")
    segments, _ = model.transcribe(
        str(raw_wav),
        language="en",
        word_timestamps=True,
        vad_filter=True,
        initial_prompt=text,  # the script itself, as a recognition hint
    )
    heard = []
    for seg in segments:
        for w in seg.words or []:
            heard.append({"w": w.word.strip(), "s": round(w.start, 3), "e": round(w.end, 3)})

    # --- map heard words back onto script words ---
    # Script words, with their trailing punctuation kept for "p".
    script = []
    for beat in ep["script"]:
        for tok in beat["text"].split():
            m = re.match(r"^(.*?)([.,;:!?…—-]+)$", tok)
            script.append({"w": m.group(1) if m else tok, "p": m.group(2) if m else ""})

    def norm(w):
        return re.sub(r"[^\w']", "", w.lower().replace("’", "'"))

    heard_norm = [norm(w["w"]) for w in heard]
    script_norm = [norm(w["w"]) for w in script]
    # SequenceMatcher aligns the two word lists; opcodes tell us which
    # script words were heard, split ("sixty-nine" -> "sixty", "nine"),
    # merged, or missed.
    matcher = difflib.SequenceMatcher(a=script_norm, b=heard_norm, autojunk=False)
    words = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            for si, hi in zip(range(i1, i2), range(j1, j2)):
                words.append({"w": script[si]["w"], "s": heard[hi]["s"], "e": heard[hi]["e"], "p": script[si]["p"]})
        elif tag in ("replace", "delete"):
            # Split the heard span evenly across the script words it
            # covers (a split word), or interpolate a missed word
            # between its neighbours. Either way the word keeps its
            # script spelling and punctuation — plan.py cuts on it.
            if j2 > j1:
                s0, e1 = heard[j1]["s"], heard[j2 - 1]["e"]
            elif words:
                s0, e1 = words[-1]["e"], words[-1]["e"] + 0.25
            else:
                s0, e1 = 0.0, 0.25
            span = max(e1 - s0, 0.05)
            for k, si in enumerate(range(i1, i2)):
                s = s0 + span * k / (i2 - i1)
                e = s0 + span * (k + 1) / (i2 - i1)
                words.append({"w": script[si]["w"], "s": round(s, 3), "e": round(e, 3), "p": script[si]["p"]})
        # "insert": Whisper heard an extra word (a stutter / hallucination)
        # — drop it; the script is the source of truth.
    words.sort(key=lambda w: w["s"])
    if len(words) != len(script):
        raise SystemExit(f"Alignment failed: {len(words)} words mapped for {len(script)} script words")
    save_json(raw_words, words)
    save_json(out_dir(slug) / "voice_meta.json", {"sig": sig, "voice": K["voice"], "speed": K["speed"]})
    print(f"Kokoro take: {len(y24) / 24000:.2f} s, {len(words)} words aligned "
          f"({len(heard)} heard by Whisper)")
else:
    print("Voice unchanged since the last call: reusing it (no regeneration).")

# --- pause tightening: same rules and limits as voice.py ---
words = load_json(raw_words)
G = {"word": 0.12, "comma": 0.2, "sentence": 0.3, "question": 0.45, "pairs": {}}
G.update(ep.get("gaps", {}))
x = decode(raw_wav)  # mono float64 at 44.1 kHz
cuts = []


def bare(w):
    return re.sub(r"[^\w]", "", w)


for a, b in zip(words, words[1:]):
    gap = b["s"] - a["e"]
    key = bare(a["w"]) + "|" + bare(b["w"])
    if key in G["pairs"]:
        keep = G["pairs"][key]
    elif "?" in a["p"] or "!" in a["p"]:
        keep = G["question"]
    elif "." in a["p"] or ":" in a["p"] or ";" in a["p"] or "…" in a["p"]:
        keep = G["sentence"]
    elif "," in a["p"] or "—" in a["p"] or "-" in a["p"]:
        keep = G["comma"]
    else:
        keep = G["word"]
    if gap > keep:
        mid = (a["e"] + b["s"]) / 2
        rm = gap - keep
        cuts.append((mid - rm / 2, mid + rm / 2))

parts, last = [], 0.0
for s, e in cuts:
    parts.append(x[int(last * SR):int(s * SR)])
    last = e
parts.append(x[int(last * SR):])
fade = int(0.004 * SR)
for i, part in enumerate(parts):
    part = part.copy()
    if i > 0 and len(part) > fade:
        part[:fade] *= np.linspace(0, 1, fade)
    if i < len(parts) - 1 and len(part) > fade:
        part[-fade:] *= np.linspace(1, 0, fade)
    parts[i] = part
y = np.concatenate(parts)
write_wav(pub_dir(slug) / "voice.wav", y)


def shift(t):
    return t - sum(min(e, t) - s for s, e in cuts if t > s)


out = [{"w": w["w"], "s": round(shift(w["s"]), 3), "e": round(shift(w["e"]), 3), "p": w.get("p", "")} for w in words]
save_json(ep_dir(slug) / "words.json", out)
print(f"Tightened {len(cuts)} pauses, removed {sum(e - s for s, e in cuts):.2f} s: "
      f"{len(x) / SR:.2f} s -> {len(y) / SR:.2f} s")
print(" ".join(f"{w['w']}@{w['s']}" for w in out))
