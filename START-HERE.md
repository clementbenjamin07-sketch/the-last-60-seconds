# Start here — The Last 60 Seconds

This is the entry point for the cloud production kit. Read this file first, then follow the links that match what you are doing.

## Current status

- **Format:** original 18–22 second vertical countdown shorts for YouTube Shorts, TikTok, and Facebook Reels.
- **Local validation:** the Apollo 11 seed has rendered as a complete silent 1080×1920 H.264 video.
- **Cloud validation:** no live GitHub Actions run has been completed yet.
- **Voice/audio:** no voice, SFX, music, or final mastered audio has been generated yet.
- **Commercial status:** the current workflow is a **no-card prototype**, not a fully cleared commercial production path. It requires ElevenLabs, whose free plan does not provide commercial rights.
- **Approval behavior:** the current workflow is one-shot. OpenCode creates the storyboard and video in a single run; Muse AI and the human review the uploaded artifact afterward. The workflow does not pause between storyboard and animation.

## Documentation map

| File | Use it for |
|---|---|
| `START-HERE.md` | Orientation, quickstart, and current limitations |
| `README.md` | Main setup and workflow overview |
| `BEST-SETUP-GUIDE.md` | Full architecture, permissions, lifecycle, and operations |
| `VOICE-AND-SOUND.md` | ElevenLabs, Kokoro, Edge TTS, SFX rights, and voice implementation status |
| `TROUBLESHOOTING.md` | Known failures and recovery steps |
| `PUBLISHING.md` | Upload checklist, metadata template, disclosure, and post log |
| `THIRD-PARTY-NOTICES.md` | Software, font, model, voice, music, and source rights |
| `SUPERVISOR-PROMPT.md` | Muse AI standing review instructions |
| `.github/ISSUE_TEMPLATE/episode-review.md` | Structured Muse review record |
| `content/episode-brief.md` | Per-episode creative and factual brief |
| `content/source-verification.md` | Claim-by-claim source verification ledger |
| `DISCUSSION-SUMMARY.md` | Project history, format decisions, alternate niches, and tool research |
| `VALIDATION.md` | What has and has not been tested |

## Quickstart to the first cloud run

### 1. Create the repository

1. Create a free GitHub account and enable two-factor authentication.
2. Create a **public** repository named `the-last-60-cloud-studio`.
3. Copy the contents of this kit to the repository root.
4. Commit and push them.

Public repositories receive free standard GitHub-hosted runner usage, subject to GitHub's current limits and abuse policies.

### 2. Configure the voice prototype

The current workflow requires an ElevenLabs API key.

1. Create or sign in to an ElevenLabs account.
2. Create an API key.
3. In GitHub, open **Settings → Secrets and variables → Actions → Secrets**.
4. Create `ELEVENLABS_API_KEY`.

Use this only for private prototyping until commercial rights are resolved. See `VOICE-AND-SOUND.md` before publishing or monetizing.

### 3. Configure OpenCode authentication and the model

OpenCode itself is free, but the selected model provider may require an account or API key.

On your computer or in Codespaces:

```bash
opencode auth login
opencode auth list
opencode models --refresh
```

Choose a provider that supports unattended API-key or environment-variable authentication in CI. OAuth-only logins stored on your personal computer are not automatically available to GitHub Actions.

For the OpenCode provider, create a repository secret named `OPENCODE_API_KEY`. The workflow passes it to OpenCode when present. For another provider, add that provider's documented environment variable to the workflow's **Generate episode** step and store its value as a GitHub secret. Never commit the key.

Then create the repository variable:

```text
Settings → Secrets and variables → Actions → Variables
Name: OPENCODE_MODEL
Value: provider/model-name
```

Use the exact case-sensitive ID printed by `opencode models`. Do not guess a model name.

Official OpenCode references:

- CLI commands: https://opencode.ai/docs/cli/
- Providers and credentials: https://opencode.ai/docs/cli/providers/
- Model selection: https://opencode.ai/docs/models/

### 4. Connect Muse AI

Give Muse AI:

- Repository contents: **Read**
- Actions: **Read**
- Issues: **Read and write** only if it should post reviews
- No access to secrets, admin, billing, or workflow settings

Give Muse AI `SUPERVISOR-PROMPT.md`, `DISCUSSION-SUMMARY.md`, and `VOICE-AND-SOUND.md`. Test that it can download an artifact before relying on it for approval.

### 5. Prepare the episode

1. Copy `content/episode-brief.md` and complete it.
2. Verify every factual claim in `content/source-verification.md`.
3. Add the topic to `content/episode-queue.csv`.
4. Confirm whether the countdown is a dramatic reconstruction or a documented interval.

### 6. Run the workflow

1. Open the repository's **Actions** tab.
2. Select **Generate The Last 60 Seconds Episode**.
3. Click **Run workflow**.
4. Enter the turning point.
5. Confirm the model override or repository variable.
6. Start the run.

Budget up to the workflow's 90-minute timeout. Actual GitHub-hosted runtime has not yet been measured.

### 7. Review before publishing

Download `last-60-episode-<run-number>` and inspect:

- `storyboard.jpg`
- `episode.json`
- `shotlist.md`
- `report.json`
- `validation.txt`
- Final MP4 with sound and muted

Muse AI should complete the episode review issue template. The human owner gives final approval. A successful workflow exit is not approval.

## First-run stop conditions

Stop and fix the setup if any of these are true:

- No exact OpenCode model is configured.
- The model provider cannot authenticate in GitHub Actions.
- `ELEVENLABS_API_KEY` is missing.
- A factual claim has not been checked against usable source text.
- Muse AI cannot access the artifact.
- The final MP4 is silent or fails validation.
- Voice, music, or SFX rights are unresolved for the intended publication.

## What not to do yet

- Do not enable scheduling.
- Do not publish the ElevenLabs free-tier voice as if it were commercially licensed.
- Do not treat Edge TTS as a cleared commercial voice source.
- Do not claim the storyboard was externally approved before animation in the current one-shot workflow.
- Do not commit `.env` files, API keys, rendered videos, or `node_modules`.
