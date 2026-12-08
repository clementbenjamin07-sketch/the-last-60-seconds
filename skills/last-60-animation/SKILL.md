---
name: last-60-animation
description: Produce an original vertical animated short for "The Last 60 Seconds" from one historical or scientific turning point. Build a sourced 18-22 second countdown script, voice it with ElevenLabs, design a storyboard before animation, draw every frame with React/SVG and Remotion, add an original countdown/caption system, generate synchronized sound, and master a 1080x1920 MP4. Use when asked for a Last 60 episode, a dramatic countdown short, a historical turning-point animation, or a scientific climax reconstruction.
---

# The Last 60 Seconds animation skill

One turning point in, one finished vertical short out. The show compresses the final moments before a historical or
scientific change into roughly twenty seconds. Every frame is SVG drawn in code and rendered by Remotion. The voice
and sound currently come from ElevenLabs. The recurring host is **The Archivist**, an original fictional keeper of a
vertical archive called the **Chronarium**. The repository-level `VOICE-AND-SOUND.md` documents the current
commercial-rights limitation and the recommended Kokoro replacement.

This is not a What If episode system. Do not use hypothetical premises, superpowers, the upstream example stories, or
upstream branding. The reusable foundation is the MIT-licensed animation engine; the format, identity, scripts, sets,
and quality gates in this skill are the Last 60 system.

| File | What it contains |
|---|---|
| `references/formula.md` | The five-beat countdown formula, script rules, and episode schema |
| `references/look.md` | Vertical visual identity, safe areas, shot grammar, and storyboard checklist |
| `references/kit.md` | Engine, Archivist rig, countdown overlay, sets, and scripts |
| `references/sound.md` | Voice, tick/pulse/alarm language, sound events, levels, and costs |
| `references/traps.md` | Production mistakes and how to avoid them |
| `studio/` | Remotion project with the reusable engine and one original Apollo 11 seed episode |
| `scripts/` | Voice, timing, storyboard, sound, motion-grid, and mastering helpers |
| `opencode/commands/last-60.md` | OpenCode command that loads the skill |

## Non-negotiable rules

- **Original show identity.** Use The Archivist, the Chronarium, the amber/teal palette, the countdown rail, and the
  Last 60 title language. Never copy another channel's hero, title, script, thumbnail, or episode structure.
- **Facts before voice.** Every historical or scientific claim must have a source in `episode.json`. Open the source
  and confirm it supports the exact wording. Never invent a quotation, number, date, or causal claim.
- **No false precision.** A twenty-second countdown is usually a dramatic compression, not a stopwatch record. Set
  `countdown.time_basis` to `dramatic_reconstruction` and display the reconstruction label unless the exact final
  interval is documented. If it is documented, set `documented` and cite the timing source.
- **Storyboard before animation.** No final render until the stills pass the checklist and the required human/Muse
  review gate has passed.
- **Every shot is a pure function of its clock.** No `Math.random`, no state, no global frame inside a shot. Use
  `rnd(seed, i)` so held and reversed segments remain deterministic.
- **Vertical first.** Master at 1080x1920, 30 fps. Keep essential action and text out of platform UI zones.
- **Sound-off readability.** The countdown, captions, and visual action must carry the story without audio.
- **Keys by name only.** Use `ELEVENLABS_API_KEY` from the environment or a `.env` above the studio. Never print,
  paste, or hardcode a key.
- **Report costs and rights.** Record ElevenLabs credits in `report.json` and remember that the free plan does not
  provide commercial rights.
- **One fresh session per episode.** Do not let context from a previous episode leak into the next.

## Setup

Needs Node 18+, FFmpeg/FFprobe, Python 3.9+ with `numpy` and `Pillow`, and an ElevenLabs key.

```bash
cp -r <skill>/studio ./last-60-studio
cd last-60-studio
npm install
```

Run all scripts from `last-60-studio`. The default title and UI fonts load from Google Fonts at render time. For
fully offline renders, put a licensed display font in `public/fonts/` and set `titleFont` in `src/studio.config.ts`.

## Pipeline

### 1. Intake and originality

Read `references/formula.md`. Turn the requested topic into one specific turning point, not a whole biography.

Search the web and YouTube for the event plus "last seconds", "countdown", and "animated short". If an existing
episode already uses the same title and dramatic construction, change the angle, selected moment, or commentary.
Record the check in `originality`. If search is unavailable, do not claim the check passed; mark it `NEEDS_REVIEW`
for Muse AI or the human.

Choose the narrative clock:

- `dramatic_reconstruction` — the normal mode; the final minute is compressed into about twenty seconds.
- `documented` — only when a reliable source documents the exact interval being counted.

### 2. Script and facts

Write `src/episodes/<slug>/episode.json`:

- `id`: PascalCase Remotion composition id
- `slug`: kebab-case folder name
- `topic`: the requested turning point
- `title`: two display lines
- `countdown`: `{ "start": 20, "end": 0, "critical": 5, "time_basis": "dramatic_reconstruction", "label": "DRAMATIC RECONSTRUCTION" }`
- `script`: 5-10 short entries with `beat` and `text`
- `facts`: each claim, exact source URL, source title, and why it supports the claim
- `originality`: similar episodes checked and how this one differs
- `shots`: `{ "id": "S1", "size": "macro", "set": "chronarium", "key": 12, "note": "what we see" }`
- `edit`: `{ "shot": "S1", "at": "f:0" }` per cut; word cues are allowed after voice generation
- `fx`: flashes/shakes cued to visible events
- `sound`: clips, events, repeats, music, and levels
- `voice`: optional ElevenLabs voice settings

Target 45-60 words. Read it aloud at a urgent but clear pace. Every line must be a picture. The final line should
supply meaning, not merely repeat the event.

### 3. Voice

```bash
python <skill>/scripts/voice.py <slug>
```

This writes `public/<slug>/voice.wav` and `src/episodes/<slug>/words.json`. Check the printed duration and word
timings. Aim for 18-22 seconds. Retune pauses with `gaps` and re-run; unchanged text reuses the cached take.

### 4. Shot list and countdown timing

Add shots and edit cues to `episode.json`, then:

```bash
python <skill>/scripts/plan.py <slug>
```

This writes `timeline.json` and `out/<slug>/shotlist.md`. The countdown metadata is carried into the timeline. Aim for
25-40 cuts per minute, with no static shot longer than about 2.5 seconds. Cut on changes in shot size or visual
information, not arbitrary camera motion.

### 5. Storyboard

Read `references/kit.md` and `references/look.md`. Write `src/episodes/<slug>/shots.tsx`, one component per shot,
and `index.tsx`. Register the episode in `src/episodes/index.ts`.

```bash
npx tsc --noEmit
node <skill>/scripts/stills.mjs <slug>
python <skill>/scripts/board.py <slug>
```

Open `out/<slug>/storyboard.jpg` and every full-size still in `out/<slug>/board/`. Check the full list in
`references/look.md`. Fix failures and re-render only the affected shots:

```bash
node <skill>/scripts/stills.mjs <slug> S3 S7
python <skill>/scripts/board.py <slug>
```

**Gate:** do not animate until the storyboard passes the skill's self-check. In the current one-shot GitHub Actions
workflow, Muse AI and the human review the uploaded storyboard and video after the run; the workflow does not pause
for external approval before rendering. A future two-stage workflow could enforce that pause.

### 6. Animation and motion review

Animate from each key pose with `poseAt`, `faceAt`, `kf`, camera moves, the countdown overlay, and `fx`. Render a
draft and inspect motion grids:

```bash
python <skill>/scripts/master.py <slug>
python <skill>/scripts/motiongrid.py <slug> S2 S5
node <skill>/scripts/stills.mjs <slug> --frames 120 240
```

Read the grids like a flipbook. Check anticipation, holds, overshoot, readable silhouettes, and countdown continuity.

### 7. Sound

Read `references/sound.md`. Generate the sound design and check voice clarity:

```bash
python <skill>/scripts/sfx.py <slug> --dry
python <skill>/scripts/sfx.py <slug>
python <skill>/scripts/mixcheck.py <slug>
```

Land illustrative hits in pauses, not on top of consonants. The tick is the show's signature. The final impact must
not mask the closing line.

### 8. Master and hand over

```bash
python <skill>/scripts/master.py <slug>
```

The master is normalized to -14 LUFS with true peaks under -1 dBTP. Watch the final file once with sound and once
muted. Hand over:

- `out/<slug>/<slug>-final.mp4`
- `out/<slug>/storyboard.jpg`
- `out/<slug>/report.json`
- `out/<slug>/shotlist.md`
- `src/episodes/<slug>/episode.json`

Report duration, resolution, loudness, ElevenLabs credits or the configured voice provider's usage, fact sources,
rights status, and any remaining concern.

## Episode file map

| Path | Purpose |
|---|---|
| `src/episodes/<slug>/episode.json` | Script, facts, countdown, shots, edit, FX, sound |
| `src/episodes/<slug>/shots.tsx` | One deterministic React/SVG component per shot |
| `src/episodes/<slug>/index.tsx` | Episode registration and optional looks |
| `src/episodes/<slug>/words.json` | Generated word timings |
| `src/episodes/<slug>/timeline.json` | Generated edit, countdown, and audio metadata |
| `public/<slug>/` | Voice, SFX, and music stems |
| `out/<slug>/` | Stills, storyboard, motion grids, renders, costs, report |
