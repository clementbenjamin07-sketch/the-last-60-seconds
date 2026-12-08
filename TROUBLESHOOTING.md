# Troubleshooting

Use this guide when setup or a workflow run fails. Identify the first meaningful error in the log, not only the final exit code.

## Stop rules

- Do not retry indefinitely.
- Do not silently switch models or voice providers.
- Do not print secrets while debugging.
- After two failed attempts at the same stage, escalate to the human owner with the log excerpt and artifact status.

## Setup and model failures

| Symptom | Likely cause | Fix |
|---|---|---|
| `No OpenCode model configured` | `OPENCODE_MODEL` is missing or blank | Run `opencode models --refresh`, copy an exact `provider/model` ID, and set the repository variable |
| Model unavailable | Wrong ID, deprecated model, or provider not authenticated | Run `opencode auth list` and `opencode models`; correct the ID or provider authentication |
| Authentication error in GitHub Actions | Credentials exist only on a personal computer | Add the provider's documented API-key environment variable to the workflow and store the key as a GitHub secret |
| `OPENCODE_API_KEY` rejected | Key is missing, revoked, or for the wrong provider | Create or rotate the key; confirm it belongs to the selected provider |
| OpenCode install fails | npm package name or registry issue | Check the Install OpenCode log; the workflow tries `@opencode/cli` and then `opencode-ai` |
| Setup fails before rendering | Missing Python, Node, FFmpeg, or system libraries | Compare the log with `scripts/setup.sh`, `devcontainer.json`, and the workflow's system dependency step |

## Voice and sound failures

| Symptom | Likely cause | Fix |
|---|---|---|
| `Missing ELEVENLABS_API_KEY secret` | Current workflow requires ElevenLabs | Add the secret for private prototyping, or implement the Kokoro adapter before removing this requirement |
| ElevenLabs quota exhausted | Free-tier credits used | Wait for reset, reduce regeneration, or use a commercially licensed paid plan |
| Voice duration outside 18–22 seconds | Script too long or pauses too large | Shorten the script or adjust `gaps`, then regenerate |
| Wrong pronunciation | Provider misreads names, dates, acronyms, or numbers | Add pronunciation-friendly spelling or punctuation and regenerate; do not alter the factual meaning |
| Word cues do not resolve | Punctuation or alignment mismatch | Use a clean neighbouring word or an explicit `f:`/`s:` cue |
| Final line masked | Music or impact too loud | Lower or move the effect; re-run `mixcheck.py` and `master.py` |
| No audio stream | Voice/SFX generation failed or master omitted audio | Inspect `public/<slug>/` and the mastering log; do not publish |
| Edge TTS 403 or token error | Unofficial endpoint changed or client is outdated | Update `edge-tts`; if it still fails, stop using it for that run. Do not bypass the error |
| Kokoro model download fails | Network, Hugging Face access, or full runner disk | Retry once, then cache the model or use a larger runner |

## Remotion and rendering failures

| Symptom | Likely cause | Fix |
|---|---|---|
| `libnspr4.so` missing | Chrome system libraries absent | Install the browser libraries listed in the workflow and `devcontainer.json` |
| Chrome crashes during render | Concurrency too high for available CPU/RAM | Render with `--concurrency=1`; do not raise it on a small runner |
| PNG render exhausts memory | Large 1080×1920 PNG intermediates | Keep the configured JPEG quality-92 intermediates; do not switch back to PNG without a memory-safe runner |
| TypeScript error on `q.p.x` | Optional palette path | Ensure the `540` fallback remains in the canvas code |
| Storyboard is stale | Captions or episode JSON changed without re-rendering stills | Re-render affected shots and rebuild `storyboard.jpg` |
| Duplicate end-card caption | Title shot also renders the shared caption | Keep `hideCaption` enabled on the title/end-card shot |
| Countdown jumps or changes style | Shot does not use the shared overlay | Use the shared countdown component and inspect every still in sequence |
| Render exceeds 90 minutes | Concurrency, repeated downloads, or oversized composition | Check the first slow stage; cache dependencies/models and render only affected segments when possible |

## Source and fact failures

| Symptom | Likely cause | Fix |
|---|---|---|
| NASA page returns navigation only | Page is JavaScript-heavy or blocked to the fetcher | Use another usable NASA page, PDF, transcript mirror, or archive; record the exact supporting passage |
| Search snippet seems to support a claim but source text is unavailable | Claim has not been verified | Mark `NEEDS_REVIEW`; do not mark it verified |
| Quotation wording is uncertain | Transcript or punctuation differs | Prefer an accurate paraphrase; do not present it as an exact quotation |
| Countdown presented as exact | Timing source does not document the interval | Change to `dramatic_reconstruction` and keep the label visible |

## Validation and artifact failures

| Symptom | Likely cause | Fix |
|---|---|---|
| Validator reports missing output | Generation failed before writing required files | Inspect the OpenCode log and `out/`; fix the first generation error |
| Validator selects the wrong episode | Multiple episodes exist in one local workspace | Clean stale output or run one episode per fresh workspace |
| Loudness validation fails | Master was not normalized or report is stale | Re-run `master.py`; confirm `report.json` matches the final MP4 |
| Artifact upload warns `no files found` | Runtime paths differ or generation failed early | Inspect the uploaded paths and the `last-60-channel/last-60-studio/` folder |
| Muse AI cannot download an artifact | Token or integration lacks Actions/artifact access | Grant read access and test with a small artifact |
| Artifact expires | Fourteen-day retention elapsed | Re-run the workflow or restore from your approved-video backup |
| Workflow exits successfully but video is poor | Technical success is not editorial approval | Complete Muse review and human review before publishing |

## Useful commands

Run these from the repository root unless stated otherwise:

```bash
bash -n scripts/setup.sh
bash -n scripts/validate-output.sh
python3 -m py_compile skills/last-60-animation/scripts/*.py
cd skills/last-60-animation/studio
npx tsc --noEmit
npm audit
```

For an existing runtime studio:

```bash
cd last-60-channel/last-60-studio
npx tsc --noEmit
node ../.claude/skills/last-60-animation/scripts/stills.mjs <slug>
python3 ../.claude/skills/last-60-animation/scripts/board.py <slug>
```

## Escalation report

When asking Muse AI or the human for help, include:

- Workflow run URL
- Failing step
- First meaningful error
- Topic and model
- Whether an artifact was uploaded
- What was already tried
- Whether any secret was exposed; if so, rotate it immediately
