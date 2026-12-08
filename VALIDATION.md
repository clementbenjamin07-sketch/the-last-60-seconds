# Validation report

Date: 2026-12-08

## Passed

- `scripts/setup.sh` and `scripts/validate-output.sh` pass `bash -n`.
- All Python skill scripts pass `python3 -m py_compile`.
- Workflow YAML parses as `Generate The Last 60 Seconds Episode`.
- The workflow includes a step that publishes `DISCUSSION-SUMMARY.md` into every Actions run summary and uploads it with the episode artifact.
- The artifact upload includes the operator guides, supervisor prompt, and source-verification template.
- The workflow passes optional `OPENCODE_API_KEY` to OpenCode and documents provider-specific CI authentication.
- The workflow and guides distinguish the current one-shot generation flow from external post-run Muse/human review.
- The kit includes a structured Muse episode-review issue template.
- Post-update YAML, JSON, shell, Python, artifact-path, and documentation-wording checks passed.
- `devcontainer.json`, `package.json`, `package-lock.json`, `episode.json`, and `timeline.json` parse as valid JSON.
- `setup.sh` completed end-to-end and created a working `last-60-channel/last-60-studio`.
- Runtime studio passes `npx tsc --noEmit`.
- Remotion dependencies are on patched version `4.0.549`; `npm audit` reports 0 vulnerabilities.
- Apollo 11 timeline resolves to 10 shots, 20.0 seconds, 600 frames, 27 cuts/minute overall, and 30 cuts/minute in the opening 10 seconds.
- All 10 storyboard stills rendered successfully.
- Portrait storyboard sheet rendered at 1176 x 3370.
- A 60-frame sample rendered successfully as H.264, 1080 x 1920, 30 fps, 2.0 seconds.
- A full 600-frame silent master rendered successfully as H.264, 1080 x 1920, 30 fps, 20.0 seconds after switching Remotion intermediates to high-quality JPEG for lower memory use.
- The final 45-frame end-card segment rendered successfully after suppressing the duplicate caption on the title shot.
- `validate-output.sh` passed a positive test with a 20-second 1080 x 1920 H.264/AAC file, storyboard, report, and sourced episode JSON.
- The custom skill contains no upstream `.git` metadata and no generated example audio.

## Not yet run

- No ElevenLabs API calls were made; no voice or sound has been generated for the seed episode.
- No GitHub repository or Actions run has been created yet.
- Muse AI has not reviewed a live run or downloaded a live artifact.
- OpenCode provider authentication has not been tested inside GitHub Actions.
- The full local render was silent because no ElevenLabs key was used. Voice, SFX, music, loudness normalization, and the final audio mix remain a live CI check.
- The current workflow does not enforce an external approval pause between storyboard and animation; that would require a two-stage workflow.
- Apollo 11 claims and quotations still require exact verification against usable source text.

## Preview evidence

- `preview/apollo-11-storyboard.jpg`
- `preview/apollo-11-s3.png`
- `preview/apollo-11-final-frame.png`
