# The Last 60 Seconds

A faceless short-form animation channel: true 60-second vertical
(1080x1920, 30 fps) countdown episodes about historical / scientific
turning points, for YouTube Shorts, TikTok and Facebook Reels.

Host: **The Archivist**, keeper of the **Chronarium**. Visual identity:
deep teal, amber, ice cyan, archive black, paper, signal red for the
critical state. Shared countdown rail, captions, and a
DRAMATIC RECONSTRUCTION label.

## Current episode — Apollo 11, v2.7

The current Apollo 11 episode is in
`content/episodes/apollo-11-v2.7/`:

- **158 spoken words**, 18 shots, 7 beats (Hook, Rule, Escalation,
  Cost, Choice, Change, Meaning)
- Voice: Kokoro **am_michael**, speed 0.9 — tightened take **60.88 s**,
  end frame **f:1826**
- Storyboard cut on the v2.7 word timings in
  `apollo-11-v2.7-storyboard.md`
- `words.json` — 158 word timings from faster-whisper ("small"
  alignment), 0 empty, 0 zero-duration

No render has happened yet. No voice audio is committed here: the
voice take (`voice.wav`, 60.88 s) is a binary file held locally and is
not part of this snapshot.

## What is in this repo

- `content/episodes/apollo-11-v2.7/` — the current episode files
  (episode.json, script, storyboard, word timings)
- `docs/` — design and research notes: the v2 format
  (`OPTIMISATIONS.md`, `V2-FORMULA.md`, `ARCHIVIST-V2.md`,
  `PILOT-TO-LONG.md`, `KOKORO-V2-NOTE.md`), the long-form design
  (`LONG-FORM-SYSTEM.md`), the niche comparison
  (`NICHE-COMPARISON.md`), and the Apollo 11 fact-check
  (`FACT-CHECK-V2.5.md`)

## What is NOT in this repo yet — the studio kit

The production studio (Remotion project, custom skill, one-shot
GitHub Actions workflow) is **not** in this repo yet. The kit archive
failed an execution-risk check when it was listed, so nothing from it
has been extracted, run, or pushed. That step needs Benjamin's
explicit go-ahead in plain words before it proceeds.

Until the kit lands, there is no workflow file here and no Actions run
can be triggered. The episode files above are the input the workflow
will consume once the studio is in place.

## Episode queue (near-miss-first)

Apollo 11, Apollo 13, Gimli Glider, Wright brothers, TIROS-1,
Berlin Wall. Space is Series 2, What If is Series 3, Myth Lab is
occasional episodes only, Future Museum is dropped.

## Rules

- Every factual claim needs a source; no invented quotations,
  numbers, dates, or causal claims.
- Commercial rights must be cleared per item (narration, music, SFX,
  fonts, source material) before an episode is labelled cleared.
- Benjamin gives final human approval before publishing. A successful
  workflow run is not approval.
- No scheduling until three consecutive episodes pass review.
