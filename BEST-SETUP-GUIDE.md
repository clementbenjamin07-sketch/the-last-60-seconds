# Best No-Card Cloud Prototype Setup for The Last 60 Seconds Animation System

## Purpose

This guide sets up a cloud prototype workflow that:

- Does not require a credit card for the current prototype
- Runs in GitHub's cloud, so local power interruptions do not stop production
- Uses OpenCode, Remotion, Python, FFmpeg, and ElevenLabs
- Produces downloadable episode artifacts
- Lets Muse AI supervise each completed run through GitHub repository, Actions, log, and artifact access
- Can later be upgraded to Oracle Cloud or a paid VM without changing the creative workflow

The current workflow is one-shot: OpenCode generates the storyboard and video in a single run, and Muse AI reviews
the artifact afterward. It does not pause for external approval between storyboard and animation. The current
ElevenLabs free tier is also not commercially licensed, so this is a no-card prototype rather than a fully cleared
commercial production path.

## Documentation map

Start with `START-HERE.md`. Use `VOICE-AND-SOUND.md` for provider rights, `TROUBLESHOOTING.md` for failures,
`PUBLISHING.md` for upload and disclosure checks, `THIRD-PARTY-NOTICES.md` for rights, and
`content/source-verification.md` for fact checking. Muse reviews should be recorded with
`.github/ISSUE_TEMPLATE/episode-review.md`.

## Recommendation

Use this architecture:

```text
                         ┌────────────────────────────┐
                         │ You: strategy + final approval │
                         └─────────────┬──────────────┘
                                       │
                         ┌─────────────▼──────────────┐
                         │ GitHub repository + queue  │
                         └─────────────┬──────────────┘
                                       │ trigger
                         ┌─────────────▼──────────────┐
                         │ GitHub Actions cloud runner │
                         │ Node / Python / FFmpeg      │
                         │ OpenCode + Last 60 skill    │
                         │ Remotion rendering          │
                         └─────────────┬──────────────┘
                                       │ artifacts + logs
                         ┌─────────────▼──────────────┐
                         │ Muse AI supervisor         │
                         │ quality / facts / platform  │
                         └─────────────┬──────────────┘
                                       │ PASS / FAIL / NEEDS_REVIEW
                                       │
                         ┌─────────────▼──────────────┐
                         │ Human final review         │
                         └─────────────┬──────────────┘
                                       │
                         ┌─────────────▼──────────────┐
                         │ Publish to Shorts/TikTok/FB │
                         └────────────────────────────┘
```

This is not an always-on server. It is an **event-driven production system**: GitHub starts a properly sized cloud machine only when an episode needs to be generated.

For one to three episodes per day, this is more reliable and cheaper than trying to keep a free PaaS web service awake.

---

# 1. Components

| Component | Role |
|---|---|
| GitHub repository | Source of truth, workflow files, queue, briefs |
| GitHub Actions | Cloud execution of each episode |
| GitHub artifacts | MP4, storyboard, reports, logs for review |
| GitHub Codespaces | Optional interactive environment for setup and debugging |
| OpenCode | AI coding agent that follows the animation skill |
| Remotion | Code-drawn animation renderer |
| Python scripts | Voice, timing, storyboard, sound, mastering helpers |
| FFmpeg | Audio/video processing and validation |
| ElevenLabs | Current voice and sound generator; free plan is not commercially licensed |
| Muse AI | Supervisor for quality, originality, facts, and platform readiness |
| You | Final creative and publishing decision |

---

# 2. Why this is the best setup for now

## No card required

A free GitHub personal account can use:

- Free standard GitHub-hosted runners for public repositories
- Limited included Actions compute for private repositories
- A monthly Codespaces quota

Official references:

- https://docs.github.com/en/billing/concepts/product-billing/github-actions
- https://docs.github.com/en/actions/reference/runners/github-hosted-runners
- https://docs.github.com/billing/managing-billing-for-github-codespaces/about-billing-for-github-codespaces

## Enough compute for this system

A standard public Ubuntu runner currently provides approximately:

- 4 CPU cores
- 16 GB RAM
- 14 GB SSD

That is enough for short Remotion episodes. This system does not need a GPU.

## Local power is not critical

Once you trigger a workflow, the episode runs in GitHub's cloud. Your computer can be off.

You only need internet access when you:

- Trigger a run
- Review a storyboard or final video
- Upload the approved video to social platforms

## Muse AI can supervise directly

Because Muse AI has GitHub access, it can inspect:

- Workflow runs
- Logs
- Run summaries
- Artifacts
- `episode.json`
- `storyboard.jpg`
- `report.json`
- `validation.txt`
- Final MP4 metadata

This creates an audit trail instead of relying on chat screenshots.

## Easy upgrade path

When you renew your card or start earning revenue, you can move the same workflow to:

- Oracle Cloud Always Free VM
- A small paid VPS
- A persistent container service
- A Telegram-controlled production bot

The creative skill and rendering pipeline stay the same.

---

# 3. Repository structure

Your GitHub repository should look like this:

```text
the-last-60-cloud-studio/
├── .github/
│   ├── workflows/
│   │   └── generate-episode.yml
│   └── ISSUE_TEMPLATE/
│       └── episode-review.md
├── scripts/
│   ├── setup.sh
│   └── validate-output.sh
├── skills/
│   └── last-60-animation/
│       ├── SKILL.md
│       ├── references/
│       ├── scripts/
│       └── studio/
├── content/
│   ├── episode-queue.csv
│   ├── episode-brief.md
│   └── source-verification.md
├── devcontainer.json
├── START-HERE.md
├── VOICE-AND-SOUND.md
├── TROUBLESHOOTING.md
├── PUBLISHING.md
├── THIRD-PARTY-NOTICES.md
├── SUPERVISOR-PROMPT.md
├── BEST-SETUP-GUIDE.md
├── DISCUSSION-SUMMARY.md
├── VALIDATION.md
├── preview/
├── LICENSE
├── NOTICE.md
└── README.md
```

The workflow creates a working folder at runtime:

```text
last-60-channel/
├── .claude/skills/last-60-animation/
├── .opencode/commands/last-60.md
├── .venv/
├── content/
└── last-60-studio/
```

Do not commit `.env`, API keys, rendered private files, or large video files to the repository.

---

# 4. GitHub account and repository setup

## 4.1 Create the account

1. Create a free GitHub personal account.
2. Enable two-factor authentication.
3. Verify your email address.

## 4.2 Create the repository

Recommended name:

```text
the-last-60-cloud-studio
```

For the first version, use a **public repository** because standard GitHub-hosted runners are free for public repositories.

The animation code is MIT-licensed, so a public repository is normally acceptable. Your generated videos are uploaded as artifacts, not committed to Git.

If you later need privacy, use a private repository, but remember that GitHub Free includes limited Actions compute rather than unlimited runner use.

## 4.3 Copy the kit

Copy these files from the workspace into the repository:

```text
.github/workflows/generate-episode.yml
.github/ISSUE_TEMPLATE/episode-review.md
scripts/setup.sh
scripts/validate-output.sh
skills/last-60-animation/
content/episode-queue.csv
content/episode-brief.md
devcontainer.json
START-HERE.md
VOICE-AND-SOUND.md
TROUBLESHOOTING.md
PUBLISHING.md
THIRD-PARTY-NOTICES.md
SUPERVISOR-PROMPT.md
DISCUSSION-SUMMARY.md
BEST-SETUP-GUIDE.md
VALIDATION.md
content/source-verification.md
.github/ISSUE_TEMPLATE/episode-review.md
preview/
LICENSE
NOTICE.md
README.md
```

Commit and push them.

---

# 5. Secrets and variables

## 5.1 Add the ElevenLabs secret

In GitHub:

1. Open the repository.
2. Go to **Settings → Secrets and variables → Actions**.
3. Click **New repository secret**.
4. Create:

```text
Name: ELEVENLABS_API_KEY
Value: your ElevenLabs key
```

Never put the key directly in the workflow file.

## 5.2 Configure OpenCode authentication and the model variable

OpenCode is free, but the selected model provider may require an account or API key. Run OpenCode locally, in
Codespaces, or in any terminal where it is installed:

```bash
opencode auth login
opencode auth list
opencode models --refresh
```

Choose a provider that supports unattended API-key or environment-variable authentication in CI. OAuth credentials
saved only on a personal computer are not automatically available to GitHub Actions.

For the OpenCode provider, add a repository secret named `OPENCODE_API_KEY`; the workflow passes it when present.
For another provider, add its documented environment variable to the workflow's **Generate episode** step and store
the value as a GitHub secret. Never commit the key.

Find the model you want to use in `provider/model` format.

Then in GitHub:

1. Go to **Settings → Secrets and variables → Actions → Variables**.
2. Create:

```text
Name: OPENCODE_MODEL
Value: provider/model-name
```

If a no-card model is available from the selected provider, use its exact ID and confirm that its terms permit your intended use. If it is not available, stop and configure a supported provider rather than guessing.

## 5.3 Optional provider keys

If you later use a paid model provider, add its API key as a GitHub secret and configure OpenCode to read it. Examples depend on the provider.

Do not add unused keys. Fewer secrets means less risk.

---

# 6. Muse AI GitHub access

Connect Muse AI to GitHub through Muse's own GitHub integration or a GitHub fine-grained token. If a native integration is unavailable, use a fine-grained token with the minimum permissions below.

## Recommended permissions

Give Muse AI:

- Repository contents: **Read**
- Actions: **Read**
- Issues: **Read and write** if you want it to post review reports
- Pull requests: **Read and write comments** if you want review comments
- Metadata: **Read**

Do **not** give Muse AI:

- Access to repository secrets
- Admin permissions
- Billing permissions
- Workflow write access unless a human reviews every change
- Permission to merge workflow changes automatically

## Supervisor instructions

Give Muse AI the contents of:

```text
START-HERE.md
VOICE-AND-SOUND.md
SUPERVISOR-PROMPT.md
DISCUSSION-SUMMARY.md
```

Use `.github/ISSUE_TEMPLATE/episode-review.md` to record each review.

Muse AI should return one of three statuses for every run:

- **PASS** — technically complete and ready for human review
- **FAIL** — blocked by missing outputs, technical errors, unsourced facts, or originality problems
- **NEEDS_REVIEW** — technically complete but requiring human judgment

A successful workflow exit is not enough. Muse AI must inspect the artifacts.

---

# 7. Episode lifecycle

## Stage 1 — Intake

Create an episode brief using:

```text
content/episode-brief.md
```

Add the topic to:

```text
content/episode-queue.csv
```

Minimum information:

- Topic
- Format
- Target duration
- Target platforms
- Fact source
- Originality notes
- Priority

## Stage 2 — Preflight review

Before triggering generation, Muse AI checks:

- The topic is not a direct copy of an existing episode.
- The premise is visually understandable.
- A real source exists for every factual claim.
- The countdown mode is chosen: dramatic reconstruction or documented.
- If documented, the exact timing source is present.
- The topic fits The Last 60 Seconds format.
- The requested duration is realistic.
- No copyrighted character or protected likeness is involved.

Status: **PASS** or **NEEDS_REVIEW**.

## Stage 3 — Generate

Trigger the workflow manually:

1. Open **Actions**.
2. Select **Generate The Last 60 Seconds Episode**.
3. Click **Run workflow**.
4. Enter the topic.
5. Confirm the model.
6. Start the run.

The workflow:

1. Installs dependencies.
2. Copies the repository-local Last 60 skill.
3. Prepares the Remotion studio.
4. Runs OpenCode non-interactively.
5. Produces the episode.
6. Validates required outputs.
7. Writes the run summary and publishes `DISCUSSION-SUMMARY.md` into it.
8. Uploads artifacts, including the discussion summary and validation report.

## Stage 4 — Storyboard review

The current workflow does not pause between storyboard generation and animation. OpenCode must self-check the
storyboard against the skill checklist before rendering. After the run, Muse AI opens the uploaded artifact and
reviews:

- `storyboard.jpg`
- Individual stills under `out/<episode>/board/`
- `shotlist.md`
- `episode.json`

It checks:

- Readability
- Character consistency
- Perspective
- Lighting
- Shot variety
- Vertical safe areas
- Countdown visibility and numerical continuity
- Reconstruction/documentary truth label
- Caption readability and sound-off clarity
- Hook strength
- Payoff and meaning

If the storyboard fails review, the episode must be fixed and re-run before publishing. A future two-stage workflow could enforce external approval before final rendering; that is not implemented yet.

## Stage 5 — Technical gate

Muse AI reviews `validation.txt` and confirms:

- Final MP4 exists
- Storyboard exists
- `report.json` exists
- Resolution matches the target
- Frame rate is correct
- Duration is correct
- Video codec is platform-friendly
- Audio exists
- Loudness and peak targets are met where reported

## Stage 6 — Content gate

Muse AI reviews:

- Script length and clarity
- Originality
- Fact source
- Whether the source supports the claim
- Whether speculation is framed as fiction
- Whether the episode adds original storytelling rather than generic repetition

## Stage 7 — Platform gate

Muse AI checks:

- Vertical 1080x1920 output for Shorts/TikTok/Reels
- Important action avoids interface overlays
- Captions or on-screen text carry the meaning
- No platform watermark
- Music and sound effects have usable rights
- AI disclosure has been considered
- Title and description are accurate

## Stage 8 — Human final approval

Muse AI posts:

```text
STATUS: PASS | FAIL | NEEDS_REVIEW
```

You then:

1. Watch the final MP4 with sound.
2. Approve or request changes.
3. Upload to YouTube Shorts, TikTok, and Facebook Reels.
4. Record the post URLs and initial metrics.

## Stage 9 — Retrospective

After 24–72 hours, record:

- Views
- Watch time
- Completion rate
- Shares
- Saves
- Comments
- Follows gained
- Any platform warnings

Use this data to choose future topics.

---

# 8. Quality gates

## Storyboard gate

| Check | Pass condition |
|---|---|
| Action readability | The main action is understandable immediately |
| Character consistency | Same character design across shots |
| Faces and hands | Not accidentally obscured |
| Props | Correct size and position |
| Perspective | Rooms, stairs, and objects make sense |
| Lighting | Consistent light source |
| Shot variety | Different sizes/angles where appropriate |
| Pacing | No static shot longer than the brief allows |
| Hook | Strong visual or question in first two seconds |
| Vertical framing | Important action remains inside safe area |
| Ending | Clear payoff or cliffhanger |

## Technical gate

| Check | Target |
|---|---|
| Resolution | 1080x1920 for social |
| Frame rate | 30 fps |
| Duration | Matches episode brief |
| Video codec | H.264 preferred |
| Audio | Present and intelligible |
| Loudness | Around -14 LUFS |
| True peak | Below -1 dBTP where reported |
| Watermark | None |
| File integrity | MP4 opens and seeks correctly |

## Content gate

| Check | Pass condition |
|---|---|
| Original character | No copied channel hero |
| Original story | No direct remake of an existing episode |
| Fact | One sourced factual spine |
| Source | URL present and supports claim |
| Script | Concise and visual |
| Speculation | Clearly framed when applicable |
| Repetition | Meaningfully different from recent episodes |

## Platform gate

| Check | Pass condition |
|---|---|
| Mobile readability | Text readable on a phone |
| Sound-off viewing | Meaning still clear |
| Safe areas | No critical action under UI overlays |
| Captions | Present when needed |
| Rights | Music/SFX usable for intended purpose |
| Disclosure | AI use considered under platform rules |
| Title | Accurate, not misleading |
| Mass production | Not a near-duplicate content flood |

---

# 9. Muse AI review format

Muse AI should use this format:

```text
RUN: <run number or URL>
TOPIC: <topic>
MODEL: <model>
STATUS: PASS | FAIL | NEEDS_REVIEW

SUMMARY:
<2-4 sentences>

EVIDENCE:
- Workflow:
- Artifacts:
- Storyboard:
- Technical:
- Originality:
- Facts:
- Rights:
- Platform readiness:

REQUIRED FIXES:
1. <fix or None>
2. <fix or None>

HUMAN DECISION:
<Ready for final human review | Blocked pending fixes>
```

The full prompt is in `SUPERVISOR-PROMPT.md`.

---

# 10. Failure handling

| Failure | Muse AI action | Retry policy |
|---|---|---|
| Model unavailable | Stop and report exact model | No automatic model switch |
| Missing ElevenLabs key | Fail before generation | Fix secret, then retry |
| ElevenLabs quota | Stop and report stage | Wait or upgrade plan |
| Remotion browser error | Recommend Linux dependencies | One retry |
| TypeScript error | Identify file and error | Focused fix, then retry |
| Storyboard failure | Block final render | Fix shots, re-render stills |
| Missing MP4/report/storyboard | Fail run | Investigate logs |
| Repeated failure | Escalate to human | Maximum two retries |
| Unsupported fact | Fail content gate | Replace or remove claim |
| Copyright/originality issue | Fail content gate | Rebuild concept |

---

# 11. Scheduling

Start with manual runs only.

Enable scheduling after:

- Three consecutive episodes pass Muse AI review.
- You can reliably download and publish artifacts.
- The free model and ElevenLabs plan are stable enough.
- The channel has a clear queue of original topics.

A simple daily schedule in GitHub Actions uses UTC:

```yaml
on:
  schedule:
    - cron: "0 6 * * *"
```

That means 06:00 UTC. Adjust for your preferred production time.

For scheduled runs, the workflow should read the next topic from `content/episode-queue.csv` or a GitHub Issue rather than using a fixed default.

Avoid enabling high-volume mass production. One to three episodes per day is a safer starting cadence.

---

# 12. Artifact management

Each run uploads an artifact named:

```text
last-60-episode-<run-number>
```

It contains:

- Final MP4
- Storyboard
- Episode JSON
- Shot list
- Reports
- Validation output
- Public audio/assets
- Operator guides, supervisor prompt, discussion summary, and source-verification template

Default retention in the kit is 14 days.

Because free artifact storage is limited:

1. Download approved videos to Google Drive or another backup.
2. Delete old artifacts you no longer need.
3. Keep only the best-performing episodes long-term.
4. Do not commit large MP4 files to Git.

---

# 13. Codespaces workflow

Codespaces is optional but useful for interactive work.

## When to use it

- Installing and testing OpenCode
- Running `/models`
- Reviewing the repository
- Debugging TypeScript or Remotion errors
- Inspecting storyboards interactively
- Testing a new channel format before automating it

## When not to use it

- As a 24/7 server
- For unattended daily production
- As permanent video storage

## Setup

The kit includes `devcontainer.json`.

1. Push it to the repository.
2. Open the repository in GitHub.
3. Click **Code → Codespaces → Create codespace**.
4. Wait for the post-create setup.
5. Add your ElevenLabs key to the Codespaces environment or `.env` file locally.
6. Start OpenCode from `last-60-channel`.

Free personal accounts currently include 120 core hours and 15 GB storage per month.

---

# 14. Security checklist

- Enable GitHub two-factor authentication.
- Store API keys only in GitHub Secrets or local `.env` files.
- Never commit `.env`.
- Never print secrets in logs.
- Give Muse AI read-only access to code and Actions.
- Give Muse AI issue/comment access only if needed.
- Do not run this workflow on untrusted pull requests.
- Review workflow changes before merging.
- Treat artifacts as potentially sensitive.
- Use a fresh OpenCode session for every episode.
- Keep retries bounded.

---

# 15. Free-tier limitations

## GitHub Actions

- Public repositories: standard runners are free.
- Private repositories: limited included compute on GitHub Free.
- Artifact storage is limited.
- Runners are ephemeral.
- Scheduled workflows may be delayed.

## GitHub Codespaces

- Monthly core-hour quota.
- Monthly storage quota.
- Not an always-on server.

## OpenCode model

- The free model may be temporary.
- Free-tier automation and commercial terms should be checked.
- Do not build the channel around a model that can disappear without warning.

## ElevenLabs

- Free plan has usage limits.
- Free plan does not provide commercial rights.
- Budget for a paid plan before monetizing, or implement the Kokoro adapter described in `VOICE-AND-SOUND.md`.

## Remotion

- Free for individuals and small teams under its licence.
- Larger companies or some automated uses may require a paid licence.

---

# 16. Upgrade path

## Upgrade to Oracle Cloud when

- You renew your card.
- You need a genuinely always-on VM.
- You want a Telegram bot for topic submission and approvals.
- You need persistent workspaces and sound libraries.
- You run several episodes per day.

## Upgrade to a paid VM when

- GitHub artifact storage becomes inconvenient.
- You need automatic uploading to social platforms.
- You need a dashboard.
- You need multiple workers.
- The channel generates enough revenue to cover $10–30/month.

## Upgrade model/voice tools when

- The free model becomes unreliable.
- Manual fixes cost more than a subscription.
- ElevenLabs free credits are insufficient.
- You need commercial usage rights.
- You begin producing longer-form episodes.

---

# 17. First-run checklist

## Before generation

- [ ] GitHub account created with 2FA
- [ ] Repository created
- [ ] Kit files pushed
- [ ] Voice provider rights understood; `ELEVENLABS_API_KEY` added for the current prototype
- [ ] OpenCode provider authentication works in GitHub Actions
- [ ] `OPENCODE_MODEL` variable added with an exact model ID
- [ ] Muse AI has read access to repo and Actions
- [ ] Muse AI has `SUPERVISOR-PROMPT.md`
- [ ] Episode brief completed
- [ ] Claims checked in `content/source-verification.md`
- [ ] Fact source supports the exact wording
- [ ] Countdown mode chosen
- [ ] Exact timing source checked if documented
- [ ] Originality check completed

## During generation

- [ ] Workflow starts
- [ ] Correct model is used
- [ ] No secrets appear in logs
- [ ] OpenCode follows the skill
- [ ] Storyboard is produced and self-checked before animation
- [ ] Team understands that Muse/human storyboard review occurs after the current one-shot run
- [ ] Countdown, captions, and truth label are visible
- [ ] Workflow completes or fails with a clear error

## After generation

- [ ] Artifact downloaded
- [ ] Final MP4 exists
- [ ] Storyboard exists
- [ ] `report.json` exists
- [ ] `validation.txt` passes
- [ ] Countdown mode and label are correct
- [ ] Muse AI review posted with `.github/ISSUE_TEMPLATE/episode-review.md`
- [ ] Voice, music, and SFX rights checked
- [ ] Human watches final video
- [ ] Human approves publishing
- [ ] Video uploaded to target platforms
- [ ] Post URLs recorded

---

# 18. Definition of done

The setup is working when:

1. You can trigger an episode from GitHub.
2. The episode runs entirely in the cloud.
3. Muse AI can inspect the run and artifacts.
4. Muse AI returns a structured review.
5. You can download a valid vertical MP4.
6. The episode passes technical, originality, factual, and platform checks.
7. You can repeat the process without using your local computer for rendering.

Once that is true, you have a reliable no-card prototype pipeline. Commercial production also requires a commercially usable voice path, cleared music/SFX rights, and completed source verification. The next step is consistency and audience data—not more infrastructure.
