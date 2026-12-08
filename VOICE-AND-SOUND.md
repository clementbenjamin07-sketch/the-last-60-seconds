# Voice and sound setup

This document separates narration, sound effects, and music so the kit does not treat “free” as automatically meaning “commercially usable.”

## Current implementation status

| Item | Status |
|---|---|
| ElevenLabs narration | Implemented in `scripts/voice.py` |
| ElevenLabs word timestamps | Implemented |
| ElevenLabs sound generation | Implemented in `scripts/sfx.py` |
| ElevenLabs free-plan commercial rights | Not provided |
| Workflow voice secret | `ELEVENLABS_API_KEY` is required |
| Kokoro narration adapter | Recommended, not implemented |
| Kokoro forced alignment | Recommended, not implemented |
| Edge TTS adapter | Not implemented; private prototyping only |
| Local SFX/music library | Not populated |

The current workflow is therefore a **no-card prototype path**, not a fully free commercial production path.

## Provider decision

### ElevenLabs — current default

Use ElevenLabs when:

- You are testing privately.
- You have a paid plan that grants the required commercial rights.
- You need high-quality narration, word timestamps, and generated sound from one service.

Do not assume the free plan permits monetized publishing. Check the current ElevenLabs terms and your account's licence before each commercial release.

Official site: https://elevenlabs.io/

### Kokoro-82M — recommended free commercial narration path

Kokoro is the leading no-card replacement for ElevenLabs narration in this kit because it:

- Uses Apache-2.0 model weights
- Requires no API key or credit card
- Runs on CPU
- Has no per-character billing
- Provides preset voices across multiple languages
- Produces 24 kHz WAV suitable for the existing FFmpeg pipeline

Official sources:

- https://github.com/hexgrad/kokoro
- https://huggingface.co/hexgrad/Kokoro-82M
- https://huggingface.co/hexgrad/Kokoro-82M/blob/main/SAMPLES.md

Suggested audition voices:

- `af_heart` — American English female preset
- `bm_george` — British English male preset

Kokoro does not provide ElevenLabs-style word timestamps and does not natively clone voices.

### Edge TTS — private prototype only

Edge TTS is free and natural, but it uses an undocumented Microsoft Edge Read Aloud endpoint. It can break, be rate-limited, or return authorization errors. Commercial rights are not clearly granted.

Use it only for private auditions and prototypes unless Microsoft explicitly clarifies the applicable rights.

Project: https://github.com/rany2/edge-tts

### Other options

- **Piper:** fast and offline, but generally less natural; engine and voice licences vary.
- **MeloTTS:** MIT-licensed multilingual candidate worth testing.
- **Chatterbox / OpenVoice / Qwen3-TTS:** useful for experimentation or cloning, but heavier and unnecessary for the current preset-narrator format.

See `DISCUSSION-SUMMARY.md` section 7 for the full comparison.

## Kokoro integration plan

Kokoro cannot simply replace the ElevenLabs call because `plan.py` depends on word timings.

Required adapter behavior:

1. Read the ordered `script` entries from `episode.json`.
2. Join them into one narration passage with deliberate punctuation.
3. Generate `public/<slug>/voice_raw.wav` with Kokoro.
4. Run forced alignment on the generated WAV.
5. Convert the alignment into the existing `words.json` schema.
6. Apply the current pause-tightening logic.
7. Write `public/<slug>/voice.wav`.
8. Preserve deterministic caching so unchanged text does not regenerate the voice.

Recommended alignment options:

- `faster-whisper` with `word_timestamps=True` — simplest CPU starting point
- WhisperX with forced alignment — stronger alignment, more setup
- Aeneas — lighter FFmpeg-based option

Illustrative dependencies, not yet wired into the workflow:

```bash
pip install kokoro soundfile faster-whisper
sudo apt-get install -y espeak-ng
```

Cache Kokoro weights, voice data, and alignment models in GitHub Actions. Do not download them from scratch on every episode.

### Acceptance criteria for the Kokoro adapter

- No API key or credit card is required.
- The generated narration is intelligible and natural enough for the channel.
- Names, dates, acronyms, and numbers are pronounced correctly.
- `words.json` is produced in the existing schema.
- The 18–22 second duration target is met after pause tightening.
- Re-running unchanged text reuses the cached take.
- A complete episode masters and passes `scripts/validate-output.sh`.
- Muse AI reviews pronunciation, timing, and factual delivery.

## Voice quality checklist

Before approving a take:

- Listen once at normal phone volume.
- Listen once through earbuds.
- Check every name, date, number, and acronym.
- Confirm the tone is calm, exact, and urgent rather than a trailer shout.
- Confirm the final line is not masked by music or impact.
- Confirm the narration matches the captions and source-verified script.
- Confirm the provider licence permits the intended use.

## Sound effects and music

ElevenLabs can generate illustrative sound, but its free-plan commercial restriction still applies. A separate rights-cleared SFX/music path is needed for commercial production.

Acceptable options include:

- Original ticks, pulses, alarms, whooshes, and impacts synthesized with Python/NumPy or FFmpeg
- CC0 effects from Freesound after verifying the specific asset licence
- Pixabay Sound Effects after reviewing the current licence
- YouTube Audio Library tracks where the licence fits the intended use

For every external asset, record:

- Asset name
- Creator
- Source URL
- Licence or terms URL
- Download date
- Intended use
- Attribution requirement

Keep licensed assets in a local `library/sfx/` or `library/music/` cache and include the rights record with the episode.

## Sound design rules

- Do not add explosions or alarms that the event did not contain.
- Land illustrative hits in pauses, not on consonants.
- Keep the signature tick quiet and consistent.
- Duck or cut music before the final line.
- Use silence as part of the drama.
- Master to about -14 LUFS with true peaks at or below -1 dBTP.

## Commercial-release rule

Do not label an episode “commercially cleared” until narration, music, SFX, fonts, source material, and platform disclosure have all been checked. Kokoro solves the narration licence and cost problem; it does not automatically solve music or SFX rights.
