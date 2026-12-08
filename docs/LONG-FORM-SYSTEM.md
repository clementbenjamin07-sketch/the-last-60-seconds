# Long-form video system — The Last 60 Seconds

**Written:** 2026-12-08
**Status:** Design document only. Nothing in this file has been built, rendered, or tested. No Kokoro run, no Remotion render, no GitHub Actions run was done to write it.
**For:** Benjamin, answering "How can we create a system to generate long-form videos?"
**Sources used:** `PILOT-TO-LONG.md`, `V2-FORMULA.md`, `OPTIMISATIONS.md`, `ARCHIVIST-V2.md`, `KOKORO-V2-NOTE.md`, `apollo-11-v2.6-script.md` / `apollo-11-v2.6-episode.json` (160 words, am_michael, speed 0.9, 18 shots), `FACT-CHECK-V2.5.md`, `NICHE-COMPARISON.md`. The kit's `SKILL.md` inside `the-last-60-cloud-studio.zip` was **not** re-read for this design: the runtime blocked extraction of that archive on an execution-risk check, so nothing was unpacked or run from it. The design below is built from the v2 documents and the project record, and it stays inside the same stack — no paid text-to-video, no GPU, no card.

## Summary table

| | Short pilot (exists) | Main Short (exists) | Tier A — long expansion | Tier B — standalone long-form |
|---|---|---|---|---|
| Length | 20 s | 60 s | 2–3 min (target 2:30) | 6–7 min (target 6:30) |
| Size | 1080×1920 vertical | 1080×1920 vertical | 1920×1080 landscape | 1920×1080 landscape |
| Frame rate | 30 fps | 30 fps | 30 fps | 30 fps |
| Frames | 600 | 1,800 | 4,500 (2:30) | 11,700 (6:30) |
| Words (am_michael, speed 0.9) | ~73 | 160 | ~375–390 | ~750–850 narrated + 60–90 s un-narrated |
| Shots | 7 | 18 | 35–45 | 70–90 |
| Cuts / minute | ~21 | ~18 | ~15–18 | ~12–14 |
| Beats | 1, 5, 6, 7 | 7 | 7, expanded | 8 (Ifverse-adapted) |
| Voice | Cut from main take | 1 take | 3–4 chunked takes, stitched | 5–6 chunked takes, stitched |
| Build only when | Topic test | After voice + storyboard pass | A Short passes review *and* gets a response | A Tier A passes review *and* gets a response |
| Money role | Discovery test | Channel format | First long-form revenue test | Where the money is, fed by Shorts |

Money context, from `NICHE-COMPARISON.md`: long-form RPM is far higher than Shorts (median long-form ~$2.30 per 1,000 views, Education & Science ~$10.22, History ~$6.93 in the cited estimates; Shorts RPM is 3–14% of long-form). Long-form is where the money is. Shorts are the feeder. That is the whole economic reason for this document.

## The one rule that carries over

**One episode, one fact ledger, one Archivist, one rig.** A long-form version is never a new episode from scratch. It is the Short, expanded: same episode slug, same facts, same voice, same Chronarium, more beats and more shots. If a long-form script needs a fact the Short did not have, that fact gets sourced and added to the same `facts` array, and the fact-check runs again on the new claims only.

---

## Tier A — 2–3 minute landscape expansion of a winning Short

### What it is

The same episode, told with room to breathe. The 60-second Short is the spine; Tier A adds a longer escalation (three demos in sequence instead of one), a longer cost section, and a longer choice section. Nothing in the Short is re-recorded or redrawn. Target **2:30** (150 s) as the default — long enough to be a real long-form video, short enough to render and fact-check in one pass.

### Numbers (am_michael, speed 0.9)

Measured pacing for am_michael: ~150–153 wpm raw in the v2.4/v2.5 tests (bm_george was ~167 wpm at the same settings — the voice, not the script, sets the pace). Pacing swings ~1 s run to run at the same settings, so word count is a target, not a guarantee; every take is verified against duration after the fact.

| Target length | Words (narrated) | Frames at 30 fps |
|---|---|---|
| 2:00 | ~300–320 | 3,600 |
| 2:30 | ~375–390 | 4,500 |
| 3:00 | ~450–470 | 5,400 |

Apollo 11 at 2:30 means adding ~215–230 words to the 160-word v2.6 script — roughly 1.4× the Short, not 2.5×, because the expansion also adds un-narrated time: held shots, tick-only pauses, schematic animations, and music.

### Beat structure (2:30, 150 s)

Same 7 beats as v2, with time boxes stretched and sub-beats added. The beats do not change; they get more room.

| Beat | Time | Words | Job, expanded |
|---|---|---|---|
| 1. Hook | 0–10 s | ~25 | Same opening as the Short, plus one line: why the Archivist kept this record. The hook must also work as a standalone YouTube hook — a stranger who never saw the Short has to stay. |
| 2. Rule | 10–30 s | ~50 | The rule, then the mechanism in two steps, not one. For Apollo 11: the computer watches the ground *and* the fuel gauge is the real clock. One schematic, animated in two stages. |
| 3. Escalation | 30–90 s | ~150 | **Three demos in sequence**, each ~20 s with its own mini-hook: (a) alarms 1202 then 1201, Houston says go; (b) the boulder field, manual control, looking for level ground; (c) dust, visibility, the 90/60/30 calls. Each demo ends on a slightly worse number than the last. |
| 4. Cost | 90–120 s | ~75 | Fuel, visibility, and the abort rule, with the schematic. The Bingo rule explained in one line ("land in 20 seconds or abort") — the fact-check already supports this. |
| 5. Choice | 120–140 s | ~50 | The Archivist holds his breath, then Houston's calls and Aldrin's altitude callouts in sequence, then Armstrong's silence. The choice beat gets *slower*, not faster — the countdown is at T-10 and under. |
| 6. Change | 140–155 s | ~25 | Contact light, the landing call, impact, silence. Same as the Short, held longer. |
| 7. Meaning + teaser | 155–150 s | ~55 | Meaning line, then a 10–15 s teaser for the next episode (Apollo 13) in the Ifverse style: a question in the comments, a next test named, no black-car copy. |

### Shots

35–45 shots, ~15–18 cuts per minute, average shot ~3.5–4 s. The 18 Short shots are reused unchanged (same stills, same functions); ~20 new shots are added, mostly in Beat 3 (one set per demo) and Beat 5 (mission-control / altitude-call inserts). New sets needed for Apollo 11: a wider lunar-surface set for the boulder field, a mission-control schematic set for the calls, and a landscape Chronarium wide. **No new hero, no new rig.** The Archivist function draws him in every shot, as in the Short.

### Landscape layout (1920×1080)

This is a real change from the Short, and it has to be designed once, not improvised per episode:

- **Stage:** 16:9. The Chronarium widens: Archivist stage-left (about one third), reconstruction stage-right (about two thirds). Host shots and reconstruction shots alternate in the same space; do not build two separate sets.
- **Countdown rail → timeline:** the vertical rail becomes a **horizontal timeline bar along the bottom** (~48 px high), with chapter ticks at each beat boundary, the current beat named in small type, and the T-minus figure at the right end. It turns amber at T-30 and red at T-10, as the rail did. The timeline is the long-form version of the rail — same job (where are we, how long is left), new shape.
- **Captions:** bottom-centre, same as the Short, carried so the video works with sound off.
- **Reconstruction label:** top-right, small, throughout: DRAMATIC RECONSTRUCTION. Same rule as the Short.
- **Chapter markers:** the timeline ticks are also YouTube chapters. Episode.json lists them (see Schema, below), so the description can carry real chapter timestamps instead of invented ones.

### Voice approach — chunked takes, stitched

Do **not** generate a single 2:30 Kokoro take. Generate **3–4 chunks, one per beat group**, each 150–220 words / 60–90 s, and stitch them:

1. Chunk 1: Beats 1–2. Chunk 2: Beat 3. Chunk 3: Beats 4–5. Chunk 4: Beats 6–7 + teaser.
2. Each chunk is generated with the same voice (`am_michael`), speed (0.9), and gaps as the Short, then aligned separately with faster-whisper (model `base` first, `small` if a chunk collapses words — the v2.5 "man" defect is the known failure mode).
3. Each chunk gets its own `words.json` with local timestamps. A merge step offsets each chunk by the cumulative tightened duration of the chunks before it and writes one merged `words.json` for the shot planner.
4. Joins: crossfade **10–20 ms** at chunk boundaries, not the 4 ms fade the Short adapter uses — the Short's 4 ms fade is part of why its cuts were noticeable, and a join between two separately generated takes needs a longer crossfade to be inaudible. Place joins only at sentence boundaries, never mid-sentence.
5. Verify per chunk (duration, 0 empty, 0 zero-duration, max word ~0.8 s) *and* for the merged file (monotonic across joins, total 118–122 s tightened for a 2:00 target, 148–152 s for 2:30). A chunk that fails is re-generated alone; the other chunks are not touched.

### Storyboard approach

One storyboard per episode, extended — not a second storyboard. The 18 Short stills are reused; ~20 new stills are added and reviewed in the same pass. Storyboard gate per *chapter* (Beats 1–2, Beat 3, Beats 4–5, Beats 6–7): each chapter's stills are reviewed before its render chunk is built. A chapter that fails review blocks only that chapter.

### SFX / music approach

Same sourcing as the Short (Openverse, CC0 first, per-file credit in `CREDITS.md`, download once and cache, never call an API per render), but a long-form video needs a **music bed**, not just spot SFX:

- **Bed:** one CC0 ambient track, looped under narration at low level (-24 to -28 LUFS under the voice), ducked 3–6 dB under narration and brought up in the un-narrated holds. One track per episode, chosen once, reused across its chapters.
- **Spot SFX:** tick, alarm, radio crackle, dust, contact-light chime, landing thud — same as the Short, plus mission-control room tone for Beat 5.
- **Silence:** the choice beat keeps 2 s of tick-only silence, as in the Short. In long-form, silence is a tool, not a gap — use it once per chapter at most, or it stops working.
- Master to **-14 LUFS**, same as the Short. Mix-check per chapter, then once for the master.

### Render approach

Remotion headless, same as the Short, but **split into chapter renders and concatenated with FFmpeg**:

- Render each chapter separately (Beats 1–2, Beat 3, Beats 4–5, Beats 6–7): each is 1,800–3,000 frames at 1920×1080, 30 fps.
- Concatenate the chapter renders with FFmpeg (same codec, same frame rate — no re-encode if the chapter renders match; one re-encode only if they do not).
- **Honest numbers:** there is no measured render time for a long-form episode in this project. The only measured render is the silent 600-frame Short master, rendered locally. Frame count scales the work — 4,500 frames is 2.5× the Short's 1,800 — but render time per frame is not constant: landscape frames are larger (1920×1080 vs 1080×1920 is the same pixel count, 2.07M, so per-frame cost should be similar), while new sets, schematics, and chapter transitions add cost. Do not quote a render time until the first chapter render is measured in Actions. The cheapest measurement is in the First Test, below.
- GitHub Actions: run chapter renders as a **matrix job** (one job per chapter, in parallel, each writing its own artifact) and a short master job that downloads the chapter artifacts and concatenates them. This is the same no-card public-repo setup as the Short. Each chapter job stays well inside the free runner limits; a single 4,500-frame job might too, but the matrix costs nothing extra and removes the single-point-of-failure.

### Episode.json schema changes (Tier A)

Backward-compatible additions to the existing schema — no existing key changes meaning:

```json
{
  "slug": "apollo-11-v2.6",
  "format": { "tier": "A", "aspect": "16:9", "width": 1920, "height": 1080, "fps": 30, "duration_target_s": 150 },
  "source_short": { "slug": "apollo-11-v2.6", "voice_take": "public/apollo-11-v2.6/voice.wav", "words": "src/episodes/apollo-11-v2.6/words.json" },
  "chapters": [
    { "id": "c1", "beats": [1, 2], "start_s": 0, "end_s": 30, "title": "The rule" },
    { "id": "c2", "beats": [3], "start_s": 30, "end_s": 90, "title": "Three alarms, one field" }
  ],
  "voice": { "kokoro": { "voice": "am_michael", "speed": 0.9, "lang": "a" },
             "chunks": [ { "id": "v1", "beats": [1, 2], "file": "voice_c1.wav" } ] },
  "longform": { "expansion_notes": "Beat 3 split into three demos; Beat 5 adds altitude callouts.",
                "teaser": { "next_slug": "apollo-13", "line": "Next: four days to invent a way back." } }
}
```

`script` beats gain an optional `chapter` field. `words.json` stays one merged file for the shot planner, plus one per-chunk file kept alongside it for debugging. `facts` gains new entries for any new claim, each with its own source — the Apollo 11 expansion needs, at minimum, the 12.6-minute descent and pitchover context, and the Bingo rule (already in the fact-check).

### Review gates (Tier A)

Same supervisor/human pattern as the Short, applied per chapter:

1. **Fact gate:** new claims only, checked against source text. The Short's fact-check is not re-run; the new claims are.
2. **Script gate:** does the expansion add information, or just words? A beat that only repeats the Short fails.
3. **Storyboard gate per chapter:** stills reviewed before that chapter renders.
4. **Voice gate per chunk:** duration, timings, listen-through at phone volume.
5. **Render gate per chapter:** frames, no blank/flashing frames, captions legible at 1920×1080.
6. **Master gate (Muse AI):** PASS / FAIL / NEEDS_REVIEW on the concatenated master, then Benjamin's final human approval. A successful workflow exit is not approval — same rule as the Short.

---

## Tier B — 6–7 minute standalone long-form, Ifverse-style, real history

### What it is

A full long-form video in the shape Ifverse proved: hook, rule, escalating demos, cost, moral choice, meaning, teaser/CTA — but with a **real event** instead of a hypothetical superpower, and the Archivist instead of a stick-figure hero. Target **6:30** (390 s). This is not an expansion of a Short; it is a new script that reuses the Short's facts, sets, and voice as raw material. Build it only after a Tier A passes review *and* gets a response.

### Numbers

Ifverse's sample ("What If Your Reaction Time Was 10x Faster?"): 7 min 13 s, 1280×720, 24 fps, **705 words**. That is ~98 words per minute of *video* — far below narration pace, because long stretches are un-narrated demos, music, and silence. Last 60 should expect the same split: a 6:30 video is not 6:30 of talking.

| Target length | Narrated words | Un-narrated time | Frames at 30 fps |
|---|---|---|---|
| 6:00 | ~700–780 | ~60–75 s | 10,800 |
| 6:30 | ~750–850 | ~60–90 s | 11,700 |
| 7:00 | ~820–920 | ~60–90 s | 12,600 |

At am_michael's ~150 wpm, 800 narrated words is ~320 s of speech; the remaining ~70 s is demos, holds, music, and the choice-beat silence. If the script is written at Short density (2.5 words per second of video), it will feel rushed at 6 minutes — write it at **~2 words per second of video**, and let the pictures carry the rest.

### Beat structure (6:30, 390 s) — Ifverse-adapted, real history

| Beat | Time | Words | Job |
|---|---|---|---|
| 1. Hook | 0–30 s | ~60 | Impossible image, then the question. Ifverse opens with impossible catches; Last 60 opens with the impossible moment (a 767 with no fuel, a lander with 30 seconds). The hook must work cold — most viewers have not seen the Short. |
| 2. Rule | 30–75 s | ~90 | The one rule that governs the whole video, with a schematic. For Apollo 11: the computer watches the ground, the fuel gauge is the clock. Same rule as the Short, taught properly this time. |
| 3. Escalation — demos 1–3 | 75–210 s | ~270 | Three demos, each ~45 s, each with its own mini-hook and its own ending number: alarms, boulders, dust. This is the Ifverse escalation, with real events instead of hypothetical ones. Each demo is a self-contained 45-second story. |
| 4. Cost | 210–270 s | ~120 | What the pressure costs, in three currencies: time, fuel, and the people waiting (Houston, the crew, the world watching). Sound thins, light narrows. |
| 5. Second escalation — stakes | 270–320 s | ~100 | The moment the cost becomes a choice: the Bingo call, the abort rule, the 20-second window. New material the Short did not have room for — what an abort would actually have meant, and what happened to the crews that did abort (sourced, or cut). |
| 6. Moral choice | 320–360 s | ~80 | The Archivist's choice beat, expanded: two options, stated plainly, with the cost of each. Hold on the face / instrument. Two seconds of tick-only silence, as in the Short. |
| 7. Meaning | 360–380 s | ~40 | The closing line, then one sentence of consequence. Specific, not "this changed history forever". |
| 8. Teaser / CTA | 380–390 s | ~20 | Next episode named, one question in the comments, like/subscribe. Ifverse's teaser, without copying its black-car device. |

### Shots

70–90 shots, ~12–14 cuts per minute, average shot ~4.5–5.5 s — slower than the Short, because a 6-minute video at 18 cuts per minute is exhausting. Shot variety is the hard requirement: the Short's 18-shot rig has to grow to ~80 shots, which means **new sets** (pre-descent, mission control, the world watching, the aftermath) and **new shot types** (wide establishing shots that can hold for 5–8 s, schematic animations that run for 20 s, not 5 s). A shot that can hold for 5 seconds without boring the viewer is a different design problem from a 3-second Short shot — budget storyboard time accordingly: roughly 2× the storyboard time of a Short per minute of video.

### Landscape layout

Same as Tier A (stage-left Archivist, stage-right reconstruction, bottom timeline with chapter ticks, top-right reconstruction label), with two additions:

- **Chapter titles on screen:** each beat boundary gets a 2-second chapter card ("The rule", "Three alarms", "The cost") — these are the YouTube chapters, and they are also retention devices: a viewer who is fading gets a new title every ~60 s.
- **Recap strip:** at the start of Beats 4 and 6, a 3-second recap of the numbers so far (fuel, altitude, time) in the timeline bar. Long-form viewers forget numbers; the Short never had to remind anyone.

### Voice approach — chunked takes, stitched, with variety

5–6 chunks, one per beat group (Hook, Rule, Demos, Cost + Stakes, Choice + Meaning, Teaser), each 120–180 words / 50–75 s. Same generation, alignment, merge, and 10–20 ms crossfade rules as Tier A. Two extra rules for Tier B:

- **Pacing variety is deliberate, not accidental.** The Hook chunk is read at speed 0.95, the Cost and Choice chunks at 0.85, the rest at 0.9. Kokoro speed is set per chunk in `episode.json`, not globally. This is the main defence against voice monotony (see "What does not transfer", below) — a single speed for 6:30 of one voice is the fastest way to lose a viewer.
- **No chunk is re-recorded to fix another chunk's duration.** If the merged total is 10 s over, trim words in the longest demo, not speed. Speed is a directing choice; duration is a script choice.

### Storyboard approach

Storyboard in **chapter passes**, one chapter at a time, with a retention check per chapter: does this chapter have its own hook, its own ending number, and a reason to watch the next chapter? A chapter that only advances the Short's story by a little fails — in long-form, every chapter has to earn its own keep. Total storyboard stills: ~80. Expect the storyboard to take longer than the render.

### SFX / music approach

Same CC0 sourcing and credits as Tier A, plus:

- **Two music beds, not one:** a low ambient bed for narration chapters, and a tension bed (same track, higher level, or a second track) for Beats 3–5. The bed changes are chapter boundaries the ear can feel.
- **Room tone per set:** Chronarium tone, mission-control tone, lunar-surface silence (no tone at all — the absence is the point).
- **Sound design per demo:** each demo in Beat 3 gets its own signature sound (alarm, wind/dust, radio crackle) so the three demos are distinguishable by ear as well as by picture.

### Render approach

Same chapter-matrix approach as Tier A, scaled up: **6 chapter renders** (one per beat group), each 1,800–3,300 frames, concatenated with FFmpeg. Do not attempt a single 11,700-frame render job — see "Biggest risk", below. Total frames 11,700 is 6.5× the Short's 1,800; even if per-frame cost is identical, the wall-clock and the chance of a transient failure (runner hiccup, Chromium crash, artifact upload failure) scale with it. The matrix is not an optimisation; it is the only way the render is survivable on free runners.

### Episode.json schema changes (Tier B)

Tier A additions, plus:

```json
{
  "format": { "tier": "B", "aspect": "16:9", "width": 1920, "height": 1080, "fps": 30, "duration_target_s": 390 },
  "source_short": { "slug": "apollo-11-v2.6", "note": "Facts, sets and voice reused; script is new, not an expansion." },
  "chapters": [ { "id": "c1", "beats": [1], "title": "The impossible moment" } ],
  "voice": { "chunks": [ { "id": "v1", "beats": [1], "speed": 0.95 } ] },
  "retention": { "chapter_hooks": ["...", "..."], "recap_points_s": [210, 320] }
}
```

### Review gates (Tier B)

Tier A gates, plus:

- **Chapter retention gate:** each chapter reviewed on its own — would a viewer who starts at this chapter stay? If not, the chapter is rewritten, not the whole script.
- **Full-script fact gate:** every new claim sourced. Tier B adds the most new claims of any tier (the "what an abort would have meant" material, the aftermath, the world-watching material) — budget fact-check time at roughly 1 hour per 100 new words of factual claim, and do not start the voice until it is done.
- **Listen-through gate:** the full merged take listened to in one sitting, at phone volume, before storyboarding. A 6-minute take that drones in the middle is caught here, not after 80 stills are drawn.

---

## What does NOT transfer — and how to mitigate each

| What breaks | Why | Mitigation |
|---|---|---|
| **Render time / Actions timeouts** | 11,700 frames in one job on a free 2-core runner is unmeasured and fragile. A transient failure at frame 10,000 loses the whole job. | Chapter-matrix renders (never a single long job), per-chapter artifacts, FFmpeg concat in a short master job. Measure per-frame render time on the first chapter render before promising any date. |
| **Artifact size and retention** | Artifacts are retained 14 days in the kit. A 1080p master plus 6 chapter renders plus voice chunks is several times the Short's artifact footprint, and a failed upload late in a job loses work. | Upload per chapter as each chapter finishes; keep only the master and the merged words.json after the master passes; delete chapter intermediates from the artifact store once the master is verified. |
| **Voice monotony** | One Kokoro voice for 6:30, at one speed, is soporific — the Short never had to solve this, because 60 s is too short to get bored. | Per-chunk speed (0.95 hook, 0.85 cost/choice, 0.9 rest), music-bed changes per chapter, un-narrated demo stretches, chapter cards, silence used sparingly. If monotony survives all of that, the script is too dense — cut words, do not add music. |
| **Shot variety** | The Short's rig has ~18 shots and 2–3 sets. Tier B needs ~80 shots and 5–6 sets. New sets drawn badly will look like a different show. | New sets are designed in the same Chronarium palette and line weight, storyboarded in chapter passes, and reviewed against the Short's stills side by side. One new set per chapter, maximum. |
| **Fact-check burden** | The Short's 160 words produced 3 fact flags. A 800-word long-form script with new material will produce proportionally more — and the new material (aftermath, "what would have happened") is the hardest to source. | Fact-check per chapter, before voice. "What would have happened" claims are either sourced to a real contingency plan or cut. No invented counterfactuals presented as fact. |
| **Audience retention** | A 60-second Short is over before a viewer can leave. A 6:30 video loses most viewers in the first 30 s and again at every chapter boundary. | Hook must work cold; every chapter has its own hook and ending number; chapter cards and recap strips at Beats 4 and 6; teaser/CTA at the end, not the middle. Measure retention on Tier A first — do not build Tier B on hope. |
| **Kokoro / faster-whisper at length** | A single long Kokoro call risks drift and memory pressure; a single long faster-whisper alignment risks a missed span collapsing words (the v2.1 closing-line collapse, the v2.5 "man" collapse). | Chunked voice and per-chunk alignment, as above. Never align more than ~90 s of audio in one faster-whisper pass. |
| **The countdown itself** | "The Last 60 Seconds" is a 60-second brand. A 6:30 video is not 60 seconds, and a countdown rail that runs for 6:30 stops meaning anything. | Tier A keeps the T-minus timeline (it is still a countdown, just a longer one). Tier B keeps the timeline bar but labels it by chapter, not by seconds — the brand is the Archivist and the turning point, not the number 60. Do not force a 390-second countdown. |
| **Cost / time per episode** | A Short is one voice take, 18 stills, one render. Tier B is 6 voice chunks, ~80 stills, 6 renders, a full fact-check, and a listen-through. Expect **3–5× the Short's production time**, not 2×. | Build Tier A first and measure it. Do not schedule Tier B until Tier A's actual hours are known. One long-form episode a week is the realistic ceiling on this stack; two is not. |

---

## First test — Apollo 11, Tier A (and what it proves for Tier B)

Apollo 11 is the obvious first expansion: the Short is already fact-checked, the voice is settled (am_michael), the sets exist, and the v2.6 take is in test. Do not pick a new topic for the first long-form test — the point of the test is the *system*, and a new topic would confound it with new facts.

### Expanded script outline, beat by beat (Apollo 11, Tier A, 2:30)

- **Beat 1 — Hook (0–10 s):** v2.6 opening, plus "I kept this one because I almost lost it." (the Archivist's stake line from `OPTIMISATIONS.md`, cut from the Short for length).
- **Beat 2 — Rule (10–30 s):** the rule, then the mechanism in two steps: the computer watches the ground; the fuel gauge is the real clock. Schematic animates in two stages.
- **Beat 3 — Escalation, three demos (30–90 s):** (a) alarms 1202 then 1201, Houston says go; (b) boulder field, manual control, looking for level ground; (c) dust, visibility, 90/60/30. Each demo ~20 s, each ending on a worse number.
- **Beat 4 — Cost (90–120 s):** fuel, visibility, Bingo rule ("At thirty seconds, the rule is land or abort"), plus the post-mission correction as a one-line Archivist aside — the gauge was wrong, they had ~45 s, not 17 s — clearly labelled as known afterwards, not known at the time.
- **Beat 5 — Choice (120–140 s):** Archivist holds his breath; Houston's calls and Aldrin's altitude callouts in sequence; Armstrong's silence; the two options stated plainly.
- **Beat 6 — Change (140–155 s):** contact light, landing call, impact, silence — held longer than the Short.
- **Beat 7 — Meaning + teaser (155–150 s):** closing line, then "Next: four days to invent a way back." (Apollo 13 teaser).

### Cheapest validation step — before building the whole system

Do not build Tier A end to end as the first step. Validate the three unknowns in order, cheapest first:

1. **One chunk, one voice test (~10 minutes of work).** Write Beat 3, demo (a) only — the alarms — as a ~120-word chunk, generate it with am_michael at speed 0.9, align it, check duration and timings. Pass criteria: 0 zero-duration words, duration within ±1 s of prediction. This proves chunked voice works and measures am_michael's real pace on new text. If it fails, the whole chunking design is wrong and you have spent 10 minutes finding out, not a week.
2. **One landscape still (~30 minutes).** Draw the Tier A layout as a single still: Archivist stage-left, reconstruction stage-right, bottom timeline with chapter ticks, top-right reconstruction label. Review it next to a Short still. Pass criteria: it reads as the same show in a wider room. If it does not, the layout is redesigned before any render is attempted.
3. **One chapter render in Actions (~1 hour).** Render Beat 3, demo (a) only — ~20 s, ~600 frames, landscape — in a manual GitHub Actions run, and measure the real per-frame render time. Pass criteria: a render time per frame that, multiplied by 4,500, fits inside a chapter job with margin. This is the number every later estimate depends on, and it does not exist yet.
4. **Then** build Tier A end to end: full script, fact-check of new claims, chunked voice, chapter storyboards, matrix renders, master, supervisor review, human approval.

If step 1 or 3 fails, stop and fix that step. Do not proceed to step 4 on hope.

---

## Commercial-rights checklist (both tiers — no episode is cleared until all are checked)

- [ ] Narration: Kokoro-82M, Apache-2.0 weights. Voice `am_michael`, speed per chunk recorded in episode.json. No ElevenLabs free, no Edge TTS, in any published episode.
- [ ] Music: Openverse, CC0 first, then commercial-filtered CC BY with credit. One bed per episode (Tier A) or two (Tier B). Licence, creator, source, and attribution recorded per file in `CREDITS.md`. Downloaded once, cached, never fetched per render.
- [ ] SFX: same as music. No SFX taken from a sample pack or a video whose licence was not checked.
- [ ] Fonts: the Short's fonts, already cleared — do not introduce a new font for long-form without checking its licence.
- [ ] Source material: NASA imagery and transcripts are generally public domain, but verify per asset — do not assume. No archival footage unless its public-domain status is confirmed. No real person's face imitated in the reconstruction; silhouettes and archival abstraction only, as in the Short.
- [ ] Facts: every claim sourced in episode.json; new long-form claims fact-checked per chapter; quotations exact or paraphrased, never invented; DRAMATIC RECONSTRUCTION label on screen throughout.
- [ ] Platform disclosure: AI-generated content disclosure as the platform requires, same as the Short.
- [ ] Do not label any episode commercially cleared until narration, music, SFX, fonts, source facts, and platform disclosure have all been checked.

---

## What this system deliberately does not include

- **No paid text-to-video** (Kling, Veo, Sora, Runway, or similar). The whole point of this stack is code-drawn determinism on free infrastructure; text-to-video would break the no-card constraint, the character lock, and the word-timing contract the shot planner depends on.
- **No GPU.** Everything runs on CPU: Kokoro, faster-whisper, Remotion headless Chromium, FFmpeg. If a step needs a GPU, it does not belong in this system.
- **No always-on local machine.** All heavy work runs in GitHub Actions on a public repo, as in the Short. Local work is writing, reviewing, and listening — never rendering a master.
- **No second voice, no guest narrator, no AI-cloned real voice.** One Archivist, one voice, per episode. Variety comes from pacing, music, silence, and pictures — not from casting.
- **No Tier B until Tier A passes.** Tier B is designed here so its shape is known; it is not scheduled. The trigger for building it is a Tier A episode passing review *and* getting a response, not a calendar date.
