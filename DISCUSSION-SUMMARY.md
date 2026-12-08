# Project discussion summary — The Last 60 Seconds

Last updated: 2026-12-08

This document is the shared context for the channel, the production system, and Muse AI. It records how the project
reached its current shape, the selected format, the alternatives discussed, the source material, and the remaining
work. It is included in the GitHub Actions run summary so every episode can be reviewed in context.

## 1. The goal

The user wants to build a **faceless short-form animation channel** for:

- YouTube Shorts
- TikTok
- Facebook Reels

The channel must:

- Start **free**, with upgrades only if it earns revenue
- Require **no credit card for the prototype**
- Run in the cloud so production does not depend on uninterrupted local power
- Use original characters, stories, and branding
- Avoid publishing upstream example episodes unchanged
- Be supervised by **Muse AI through GitHub repository and Actions access**
- Keep a later upgrade path to a persistent VM if the user renews a card or starts earning

No country, age, hardware specification, language, or existing audience was provided. Do not assume those details.

## 2. How we got here

### 2.1 Original cloud-hosting problem

The first production idea was a persistent Oracle Cloud VM running the animation pipeline. That would have provided an
always-on machine, but Oracle registration requires identity and payment verification. The user's cards are expired,
so Oracle is blocked until a valid card is available. Do not bypass that verification.

The user also explained that local power is unreliable. A local-only workflow was therefore not acceptable.

### 2.2 Search for a no-card cloud setup

Several alternatives were reviewed:

- GitHub Actions
- GitHub Codespaces
- Google Cloud Shell
- Kaggle Notebooks
- Render Free
- Fly.io
- Cloudflare Workers
- Vercel and Netlify
- Google Cloud Free Tier

The conclusion was that **GitHub Actions on a public repository** is the best current fit:

- No credit card is required for standard runners on public repositories
- It can run the complete OpenCode + Remotion + FFmpeg job as a batch process
- The user's computer can be off while the episode renders
- Artifacts and logs are available for Muse AI review
- Codespaces can be used optionally for interactive setup and debugging

This is an event-driven production system, not an always-on server.

### 2.3 Discovering the animation stack

The project found two FreshStack resources:

1. [2D Animation With Claude: Free What If Skill](https://www.freshstack.ai/resources/claude-2d-animation)
2. [Free AI Animation With OpenCode: The $0 Setup](https://www.freshstack.ai/resources/free-ai-animation)

These resources described a code-drawn animation pipeline:

- OpenCode or Claude Code as the coding agent
- A reusable skill containing the production recipe
- React/SVG for every frame
- Remotion for rendering
- Python helpers for voice timing, shot planning, storyboards, sound, and mastering
- FFmpeg for audio/video processing
- ElevenLabs for voice and sound

The important technical lesson was **storyboard before animation**. A still is fast to render and review; a full video is
slow. The skill should force the agent to fix composition, lighting, hands, props, and readability before animating.

The resources also emphasized that the recurring character should be drawn by code, not generated anew for every
shot. That keeps the character consistent and makes rerenders inexpensive.

### 2.4 The upstream What If skill

The technical foundation was cloned from:

- [kelano86/what-if-animation](https://github.com/kelano86/what-if-animation)

The repository is MIT-licensed and includes:

- A React/SVG character rig
- Remotion compositions
- Python scripts for voice, timing, storyboards, sound, motion grids, and mastering
- Sets, props, lighting, and UI helpers
- Example What If episodes

The upstream project was reviewed as a technical foundation. Its example stories, characters, branding, and What If
formula were not adopted as the new channel's content.

### 2.5 The reference channel

The user noted that the broader channel concept is modeled in the sense that the source material studies:

- [IfverseTales on YouTube](https://www.youtube.com/@IfverseTales)

IfverseTales is a reference for the What If/sci-fi storytelling genre: short hooks, escalating demonstrations, fast cuts,
a recurring stick-figure-style hero, and a real fact embedded in the story.

This is a **study reference only**. The Last 60 channel must not copy Ifverse characters, titles, scripts, episode
structures, thumbnails, or audio. The custom format below is intentionally different.

### 2.6 Format decision

The user did not want to make the same content as the upstream What If videos. After considering alternatives, the user
selected:

> **The Last 60 Seconds** — dramatic countdown shorts before historical or scientific turning points.

The target is approximately **20 seconds** per episode, mastered vertically at **1080×1920, 30 fps**.

The selected format is now the active channel identity. The alternatives later in this document are preserved only in
case the user changes direction.

## 3. Current channel identity: The Last 60 Seconds

### Format

- 18–22 seconds
- 1080×1920 vertical master
- 30 fps
- Historical or scientific turning point
- Five-beat dramatic countdown
- One sourced factual spine
- Original recurring host: **The Archivist**
- Original setting language: **The Chronarium**
- Shared countdown rail, truth label, and captions
- Storyboard self-check before final animation; Muse AI and human artifact review after the current one-shot workflow
- Final line explains why the moment mattered

### Five beats

1. **The hinge** — name the event and stake in the first two seconds
2. **The lock** — establish what is about to happen
3. **The pressure** — escalate with specific obstacles
4. **The convergence** — decisive actions collapse toward one point
5. **The change** — land the event and give it meaning

### Truth and originality rules

- A 20-second countdown is usually a **dramatic reconstruction**, not an exact stopwatch record.
- The on-screen label must say `DRAMATIC RECONSTRUCTION` unless the exact interval is documented.
- If the countdown is documented, the exact timing source must be cited.
- Historical figures may be named in narration, but visuals should use original silhouettes or archival abstraction.
- Every factual claim needs a source in `episode.json`.
- Every episode needs an originality check.
- If search is unavailable, the originality gate is `NEEDS_REVIEW`, not a false pass.

### Included seed episode

An original Apollo 11 seed episode is included:

- Topic: Apollo 11's final descent to the Moon
- 10 shots
- 20.0 seconds
- 600 frames
- 27 cuts/minute overall
- 30 cuts/minute in the opening 10 seconds
- Sourced to NASA mission and transcript pages
- Labelled as a dramatic reconstruction
- Full silent local render completed; voice and sound are not generated yet

Preview files:

- `preview/apollo-11-storyboard.jpg`
- `preview/apollo-11-s3.png`
- `preview/apollo-11-final-frame.png`

## 4. Other niches and content ideas discussed

These are **alternatives, not the selected format**. Keep them here in case the user changes their mind. Any switch
requires updating the skill, queue, supervisor prompt, and quality gates before new episodes are approved.

### 4.1 What If hypotheticals

The original upstream direction: everyday powers or changes with escalating benefits, costs, and consequences.

Possible angles, subject to a fresh originality search:

- See one minute ahead
- Never need sleep
- Copy and paste physical objects
- Rewind a short moment
- Reaction time far beyond normal
- A real-life inventory system
- Perfect memory
- Time moving at different speeds

Do not copy existing Ifverse titles or scripts. If this niche is chosen, build a new identity and verify every premise
against existing episodes.

### 4.2 Future Museum

A museum-from-the-future format explaining technologies, inventions, and scientific ideas through artifacts and
exhibits.

Possible content ideas:

- The museum of inventions that do not exist yet
- Tomorrow's medicine
- Cities in 2100
- The last job a human will do
- A museum of failed futures
- Artifacts from a post-scarcity world
- The physics of teleportation
- What a Martian city would need to survive

### 4.3 Myth Lab

A science-meets-mythology format testing legends, monsters, and ancient stories against science.

Possible content ideas:

- What the myths got right
- Monsters through biology and physics
- Ancient mysteries with modern evidence
- The science inside famous legends
- Mythical creatures that almost could exist
- Lost cities and the environments that may have buried them

### 4.4 The Last 60 Seconds backlog

If the selected format continues, these are starter topics:

- Apollo 13's command module power-up
- The Wright brothers' first powered flight
- The first transmission from TIROS-1
- The fall of the Berlin Wall
- The first transatlantic radio signal
- The moment a major scientific experiment first succeeds
- The final seconds before a famous discovery
- A spacecraft's critical landing or flyby
- The last moments before a historic expedition turns back or pushes on

Every topic still needs a specific turning point, a source check, and an originality review.

## 5. Source links and how they were used

### FreshStack — Claude 2D animation

<https://www.freshstack.ai/resources/claude-2d-animation>

Used for:

- Storyboard-first production method
- Code-drawn character consistency
- Measuring a reference style instead of copying it
- The original What If story formula as genre research
- Cost and workflow expectations

Not used for:

- Last 60 characters
- Last 60 titles
- Last 60 scripts
- Unchanged example episodes

### FreshStack — free AI animation with OpenCode

<https://www.freshstack.ai/resources/free-ai-animation>

Used for:

- The OpenCode + free model + skill architecture
- The `.claude/skills` and `.opencode/commands` setup pattern
- ElevenLabs voice/sound integration
- The advice to start a fresh session per episode
- The advice to search YouTube manually and verify facts
- The no-subscription production approach

Time-sensitive claims on that page, such as free model availability and free credit amounts, must be rechecked before
relying on them.

### Upstream What If animation skill

<https://github.com/kelano86/what-if-animation>

Used for:

- MIT-licensed engine foundation
- Character rig
- Remotion project structure
- Python production scripts
- Lighting, props, sets, and audio pipeline patterns

Preserved through:

- `skills/last-60-animation/LICENSE`
- `skills/last-60-animation/NOTICE.md`
- Root `LICENSE` and `NOTICE.md`

Not used for:

- Upstream example episodes
- Upstream generated audio
- What If branding or premise formula as the new channel's identity

### IfverseTales

<https://www.youtube.com/@IfverseTales>

Used for:

- Genre and pacing research
- Understanding the appeal of speculative short-form animation
- Studying hooks, escalation, and story structure

Not used for:

- Characters
- Titles
- Scripts
- Episode concepts presented as original
- Audio or visual assets

## 6. Current production system

### Repository kit

The folder `github-actions-kit/` is intended to become a public GitHub repository.

Main components:

- `.github/workflows/generate-episode.yml` — manual one-shot cloud episode workflow
- `.github/ISSUE_TEMPLATE/episode-review.md` — structured Muse review record
- `scripts/setup.sh` — prepares the local custom skill and studio
- `scripts/validate-output.sh` — validates format, duration, codec, audio, loudness, facts, and countdown
- `skills/last-60-animation/` — original Last 60 production skill
- `content/episode-queue.csv` — starter topic queue
- `content/episode-brief.md` — pre-production template
- `content/source-verification.md` — claim-by-claim source ledger
- `START-HERE.md` — operator entry point and quickstart
- `VOICE-AND-SOUND.md` — provider rights and Kokoro implementation plan
- `TROUBLESHOOTING.md` — known failures and recovery steps
- `PUBLISHING.md` — upload, disclosure, and post-publication checks
- `THIRD-PARTY-NOTICES.md` — software, font, model, voice, music, and source rights
- `SUPERVISOR-PROMPT.md` — Muse AI standing instructions
- `BEST-SETUP-GUIDE.md` — full no-card prototype architecture and operations guide
- `DISCUSSION-SUMMARY.md` — this document
- `VALIDATION.md` — local validation evidence
- `preview/` — storyboard and frame previews

### Workflow behavior

Each manual run:

1. Checks out the repository
2. Installs Node, Python, FFmpeg, and browser dependencies
3. Installs OpenCode
4. Copies the repository-local Last 60 skill into the runtime folder
5. Prepares the Remotion studio
6. Resolves the OpenCode model
7. Runs OpenCode non-interactively with the requested topic
8. Validates the outputs
9. Writes a run summary
10. Publishes this discussion summary into the run summary
11. Uploads the episode artifact and operator documents

The workflow does not pause between storyboard generation and animation. OpenCode must self-check the storyboard,
then Muse AI and the human review the uploaded artifact after the run. A future two-stage workflow could enforce
external approval before rendering.

### Muse AI role

Muse AI should receive:

- Repository contents: read
- Actions: read
- Issues/comments: read/write only if it should post reviews
- No access to secrets, admin, billing, or automatic workflow changes

Muse AI returns:

- `PASS`
- `FAIL`
- `NEEDS_REVIEW`

A successful workflow exit is not approval. Muse AI must inspect the storyboard, facts, originality notes, technical
report, validation output, final MP4, and rights evidence. Reviews should be recorded with
`.github/ISSUE_TEMPLATE/episode-review.md`.

## 7. Tools used and free alternatives

This section lists the tools the production system actually uses, then reviews free or open-source alternatives. The
voice recommendation is important because the current pipeline uses ElevenLabs for both speech and sound, while the
ElevenLabs free plan does not provide commercial rights.

### 7.1 Tools used by the current system

| Tool | Role | Free/no-card status | Notes |
|---|---|---|---|
| GitHub Actions | Cloud episode runner | Free standard runners for public repositories | Ephemeral; artifacts must be downloaded or retained |
| GitHub Codespaces | Optional interactive studio | Free monthly quota on GitHub Free | Not an always-on server |
| GitHub repository | Source of truth and review trail | Free | Public is recommended for free standard runners |
| GitHub Artifacts | MP4, storyboard, reports, source files | Included allowance | Limited storage; 14-day retention in this kit |
| OpenCode | Coding agent that follows the skill | Free/open source; model costs vary | Requires `OPENCODE_MODEL` |
| Remotion | Code-drawn video renderer | Free for individuals and small teams under its licence | Patched to `4.0.549` in this kit |
| React + SVG | Every animated frame | Free | Deterministic, reusable character rig |
| Node.js | Remotion runtime | Free | Workflow uses Node 22 |
| Python | Voice, timing, storyboard, sound, mastering helpers | Free | Workflow uses Python 3.12 |
| NumPy | Audio processing | Free | Used by the Python scripts |
| Pillow | Storyboard/contact-sheet images | Free | Used by `board.py` |
| FFmpeg / FFprobe | Audio/video processing and validation | Free | Required for mastering and metadata checks |
| Chrome Headless Shell | Remotion rendering browser | Free | Downloaded by Remotion; system libraries installed in CI |
| npm | Node dependency management | Free | Lockfile included |
| ElevenLabs | Current voice and sound generator | Free tier without card, but non-commercial | Current default; paid commercial licence later if revenue allows |
| Muse AI | Supervisor/reviewer | Depends on Muse access | Uses GitHub repository and Actions access |
| Google Fonts | Bricolage Grotesque, Fragment Mono, Kalam | Free under font licences | Network needed at render time unless replaced with local fonts |
| NASA and other primary sources | Fact verification | Free to read | Source URLs are stored in `episode.json` |

Supporting tools and services that may be used during research or optional upgrades:

- Hugging Face for open-model downloads and model cards
- `faster-whisper` or WhisperX for forced alignment if a local TTS engine is used
- Freesound, Pixabay Sound Effects, or the YouTube Audio Library for licensed sound effects/music
- A fine-grained GitHub token for Muse AI if it cannot use a native GitHub integration

### 7.2 Voice options compared

The table below is a practical production comparison, not legal advice. Free tiers and licences change, so recheck the
linked terms before publishing a monetized episode.

| Option | Cost/card | Voice quality | Commercial use | CI fit | Main catch |
|---|---|---|---|---|---|
| **ElevenLabs** | Free tier, no card | Excellent, highly expressive | Free plan: no commercial licence | Excellent API and word timestamps | Current default, but not a long-term free commercial solution |
| **Kokoro-82M** | Free/open weights, no card | Very good for its size; natural narration | Yes, Apache-2.0 weights | Good on CPU; short episodes are practical | No native word timestamps; no voice cloning |
| **Edge TTS** | Free, no key/card | Excellent Microsoft neural voices | Unclear/unofficial; not recommended for monetized content | Very easy; MP3 and word-boundary output | Undocumented endpoint, can break, commercial rights uncertain |
| **Piper** | Free/open source, no card | Good but usually less natural than Kokoro | Engine/voice licences vary; active project is GPL-3.0 | Excellent on CPU/offline | More robotic; check each voice model licence |
| **MeloTTS** | Free/open source, no card | Good multilingual narration | MIT code; check model/voice terms | CPU practical | Smaller ecosystem and fewer production integrations |
| **Chatterbox** | Free/open weights, no card | Expressive, supports cloning | MIT according to current project terms | Heavier than Kokoro | More setup; output/voice rights and watermark behavior need review |
| **OpenVoice** | Free/open source, no card | Good cloning-focused output | MIT according to project terms | More setup than Kokoro | Cloning is unnecessary for this channel and adds consent/rights complexity |
| **Qwen3-TTS** | Free/open weights, no card | Strong newer open model | Apache-2.0 according to current model terms | 0.6B/1.7B models; heavier than Kokoro | More memory and slower CPU inference |
| **Azure AI Speech** | Free F0 tier, but Azure account/card required | Excellent official neural voices | Official paid route is commercially usable | Excellent API | Does not satisfy the strict no-card requirement |
| **Google Cloud TTS** | Monthly free characters, but billing account/card required | Excellent official neural voices | Commercially usable under normal terms | Excellent API | Does not satisfy the strict no-card requirement |
| **Hugging Face Inference Providers** | No meaningful free inference tier in late 2026 | Varies by hosted model | Varies by provider | Easy API | Not a reliable free production route |

### 7.3 Best no-card workaround for ElevenLabs: Kokoro-82M

**Recommendation:** use **Kokoro-82M** as the first free, commercially clear replacement for ElevenLabs voice.

Why it fits this project:

- No API key and no credit card
- Apache-2.0 model weights
- Runs on a normal CPU, including a GitHub-hosted Ubuntu runner
- No per-character billing or usage quota
- 54 preset voices across multiple languages
- Good natural narration for short-form video
- Outputs 24 kHz WAV, which fits the existing FFmpeg pipeline
- No real-person voice cloning, so there is no celebrity/consent issue

Official links:

- Kokoro repository: https://github.com/hexgrad/kokoro
- Kokoro model card: https://huggingface.co/hexgrad/Kokoro-82M
- Voice samples: https://huggingface.co/hexgrad/Kokoro-82M/blob/main/SAMPLES.md

Suggested starting voices for a calm documentary narrator:

- `af_heart` — American English female preset
- `bm_george` — British English male preset

These are starting points, not a final casting decision. Generate the actual Apollo 11 script with two or three voices and
choose by listening.

### 7.4 The main integration issue: word timestamps

The current `voice.py` receives word timestamps from ElevenLabs. Kokoro does not provide the same timestamp structure.
The existing `plan.py` needs word timings to cut shots on spoken words.

Recommended workaround:

1. Generate the voice with Kokoro.
2. Run local forced alignment on the generated WAV.
3. Convert the alignment into the existing `words.json` format.
4. Reuse the current pause-tightening, shot planning, storyboard, sound, and mastering steps.

Practical alignment options:

- `faster-whisper` with `word_timestamps=True`
- WhisperX with a forced-alignment model
- Aeneas for simpler FFmpeg-based alignment

For 18-22 second episodes, `faster-whisper` on CPU is the simplest first implementation. Model weights should be cached
between GitHub Actions runs so the workflow does not download them every time.

Illustrative install shape, not yet wired into the workflow:

```bash
pip install kokoro soundfile faster-whisper
sudo apt-get install -y espeak-ng
```

The production adapter should:

- Read `script` from `episode.json`
- Join the script into one narration passage
- Generate `public/<slug>/voice_raw.wav`
- Align the audio to produce `words.json`
- Apply the existing pause tightening
- Write `public/<slug>/voice.wav`

This adapter is a recommended next enhancement. The current workflow still uses ElevenLabs.

### 7.5 Fastest free prototype option: Edge TTS

Edge TTS is the easiest way to hear a script in a natural Microsoft neural voice:

- No API key
- No account
- No credit card
- MP3 output
- Word-boundary/subtitle support
- Very natural English voices

Official project link:

- https://github.com/rany2/edge-tts

However, it calls an undocumented Microsoft Edge Read Aloud endpoint. It is not an official Azure API, it can break when
Microsoft changes the service, and commercial rights are not clearly granted. Use it for private tests and prototypes,
not as the assumed voice engine for a monetized channel.

Microsoft licensing discussion:

- https://learn.microsoft.com/en-au/answers/questions/5925556/commercial-use-of-edge-read-aloud-voices-via-edge

### 7.6 Other free voice options

**Piper**

- Very fast and fully offline
- Good for constrained CPUs and Raspberry Pi
- Less natural than Kokoro for narration
- Active development moved to `OHF-Voice/piper1-gpl`
- Each voice model can have its own licence

https://github.com/OHF-Voice/piper1-gpl

**MeloTTS**

- Multilingual, CPU-friendly
- English, Spanish, French, Chinese, Japanese, and Korean
- MIT-licensed code according to the repository
- Worth testing if Kokoro's voice catalogue does not fit

https://github.com/myshell-ai/MeloTTS

**Chatterbox / OpenVoice / Qwen3-TTS**

- Better suited to experimentation, voice design, or cloning
- More setup and compute than this channel currently needs
- Review output watermarking, model licences, and voice consent before use

### 7.7 Free sound effects and music workarounds

If the channel also needs to reduce ElevenLabs sound usage:

- Generate simple ticks, pulses, alarms, whooshes, and impacts with Python/NumPy or FFmpeg.
- Use CC0 or clearly licensed effects from Freesound.
- Use Pixabay sound effects only after reviewing the current licence.
- Use the YouTube Audio Library for music where its licence fits the channel.
- Keep a local `library/sfx/` cache so each sound is generated or downloaded once.

The current seed episode already describes its sound events in `episode.json`; those events can be implemented with a
different generator without changing the storyboard or edit.

### 7.8 Recommended voice strategy

1. **Now, for private testing:** keep ElevenLabs free or use Edge TTS for quick auditions.
2. **Before monetization:** implement Kokoro-82M plus forced alignment as the default no-card voice path.
3. **If revenue starts:** compare Kokoro against a paid ElevenLabs or other commercial voice plan and keep whichever sounds
   better on the actual scripts.
4. **Do not depend on Edge TTS for published commercial episodes** unless Microsoft explicitly clarifies the rights.
5. **Cache every generated voice and sound file** so script tweaks do not require regeneration unless the text changes.

## 8. What has been validated locally

- Shell scripts pass syntax checks
- Python scripts compile
- Workflow YAML and JSON files parse
- `setup.sh` completed end-to-end
- TypeScript passes
- Remotion is on patched version `4.0.549`
- `npm audit` reports zero vulnerabilities
- All 10 Apollo 11 storyboard stills rendered
- A full 20-second silent H.264 master rendered at 1080×1920 and 30 fps
- The output validator passed a positive test

The full local render is silent because no ElevenLabs API key was used.

## 9. What still needs to be done

1. Download the workspace folder.
2. Create a public GitHub repository, suggested name: `the-last-60-cloud-studio`.
3. Push the contents of `github-actions-kit/` to the repository root.
4. Add the repository secret `ELEVENLABS_API_KEY`.
5. Configure OpenCode provider authentication for CI; add `OPENCODE_API_KEY` for the OpenCode provider or the selected provider's documented environment variable.
6. Add the repository variable `OPENCODE_MODEL` using an exact available model ID.
7. Connect Muse AI through its own GitHub integration or a fine-grained token, and test artifact download access.
8. Give Muse AI `START-HERE.md`, `VOICE-AND-SOUND.md`, `DISCUSSION-SUMMARY.md`, and `SUPERVISOR-PROMPT.md` as context.
8. Run the first GitHub Actions episode manually.
9. Complete `content/source-verification.md` for the episode and resolve every `NEEDS_REVIEW` claim.
10. Review the artifact with Muse AI using the episode review issue template.
11. Fix any storyboard, factual, technical, rights, or platform issues.
12. Watch the final MP4 with sound and muted.
13. Give human approval before publishing.
14. Follow `PUBLISHING.md` and upload approved episodes to YouTube Shorts, TikTok, and Facebook Reels.
15. Record post URLs and early performance data.
16. Only consider scheduling after three consecutive episodes pass review.
17. If a fully free commercial voice path is wanted before revenue, implement the Kokoro-82M adapter and forced-alignment step described in section 7.4.
18. If external approval before rendering is required, split the workflow into storyboard and render stages; the current one-shot workflow only reviews after generation.

## 10. Important constraints and cautions

- Do not bypass Oracle verification while the user's cards are expired.
- Do not commit `.env` files or API keys.
- Do not run the workflow on untrusted pull requests.
- Do not treat free model availability or free-tier terms as permanent.
- ElevenLabs' free plan does not provide commercial rights; the current no-card workflow is a prototype until Kokoro or a paid commercial provider is configured.
- Remotion's licence may require payment for larger companies.
- Do not enable high-volume scheduling before the workflow and review gates are reliable.
- Do not describe the current one-shot workflow as enforcing external storyboard approval before animation.
- Do not change the channel format without updating the skill, queue, brief, supervisor prompt, and quality gates.
- Keep the selected format as **The Last 60 Seconds** unless the user explicitly changes it.
