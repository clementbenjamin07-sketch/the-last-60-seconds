# The Last 60 Seconds — original vertical animation skill

Turn one historical or scientific turning point into an original 18-22 second vertical animated short. The show uses a
dramatic countdown, an original recurring host called **The Archivist**, and a dark teal/amber visual system called the
**Chronarium**.

Every frame is React/SVG rendered by Remotion. Voice and sound are generated with ElevenLabs. No image model, video
model, GPU, or local render farm is required.

## What it makes

- 1080x1920, 30 fps social-first master
- Five-beat countdown script with sourced facts
- Shared timer, reconstruction label, and captions
- Storyboard before animation
- Original code-drawn characters and event reconstructions
- Synchronized ticks, pulses, alarms, impacts, and music
- Final MP4 normalized to -14 LUFS with peaks under -1 dBTP

The included Apollo 11 episode is an original seed and technical example. It contains no upstream example audio.

## Requirements

- Node 18+
- FFmpeg and FFprobe
- Python 3.9+ with `numpy` and `Pillow`
- ElevenLabs API key named `ELEVENLABS_API_KEY`
- OpenCode or another coding agent that can follow `SKILL.md`

## Local setup

```bash
cp -r skills/last-60-animation/studio ./last-60-studio
cd last-60-studio
npm install
export ELEVENLABS_API_KEY="your-key"
```

From the studio folder:

```bash
python ../skills/last-60-animation/scripts/voice.py apollo-11
python ../skills/last-60-animation/scripts/plan.py apollo-11
npx tsc --noEmit
node ../skills/last-60-animation/scripts/stills.mjs apollo-11
python ../skills/last-60-animation/scripts/board.py apollo-11
```

Open `out/apollo-11/storyboard.jpg` before animating. After approval:

```bash
python ../skills/last-60-animation/scripts/sfx.py apollo-11
python ../skills/last-60-animation/scripts/master.py apollo-11
```

The final video is `out/apollo-11/apollo-11-final.mp4`.

## OpenCode

Put the skill under `.claude/skills/last-60-animation` and copy
`opencode/commands/last-60.md` to `.opencode/commands/last-60.md`. Start OpenCode from the channel folder and run:

```text
/last-60 Apollo 11's final descent to the Moon
```

The GitHub Actions kit in this repository performs the same setup automatically and keeps the skill versioned with
the workflow.

## Rules

- Original stories and characters only.
- Facts are sourced before voice generation.
- Compressed countdowns are labelled as reconstructions.
- The agent self-checks the storyboard before animation; Muse AI and the human review the artifact after the current one-shot workflow.
- Essential action stays inside vertical safe areas.
- The story must work with sound off.
- Never commit `.env` or API keys.

## Licences and attribution

The reusable animation engine derives from FreshStack's MIT-licensed
[`what-if-animation`](https://github.com/kelano86/what-if-animation) project. The original licence is preserved in
`LICENSE`, and this fork's changes are described in `NOTICE.md`.

Remotion, fonts, voices, and sound effects remain subject to their respective licences and service terms. ElevenLabs'
free plan does not provide commercial rights. See the repository-level `VOICE-AND-SOUND.md` and
`THIRD-PARTY-NOTICES.md` before publishing or monetizing.
