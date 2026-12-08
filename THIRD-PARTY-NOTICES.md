# Third-party notices and rights checklist

This document supplements the upstream MIT attribution in `NOTICE.md`. It is a production checklist, not legal advice. Licences and service terms change; verify them before commercial publication.

## Software and technical foundation

| Component | Typical licence / terms | Kit use | Action before commercial use |
|---|---|---|---|
| FreshStack `what-if-animation` | MIT, copyright 2026 FreshStack | Reusable engine, rig, scripts, and production patterns | Preserve `LICENSE`, `NOTICE.md`, and skill-level attribution |
| Remotion | Company licence; free for eligible individuals and small teams | Video renderer | Review https://www.remotion.dev/docs/license |
| React | MIT | UI and SVG compositions | Preserve dependency notices if redistributing |
| Node.js | MIT | Runtime | No special action for normal use |
| Python | PSF licence | Scripts runtime | No special action for normal use |
| NumPy | BSD licence | Audio processing | Preserve notices if redistributing |
| Pillow | HPND/PIL licence | Storyboard images | Preserve notices if redistributing |
| FFmpeg | LGPL/GPL depending on build and options | Audio/video processing and validation | Review the installed build and redistribution obligations |
| OpenCode | Check the current repository licence | Coding agent | Review https://opencode.ai/ and its linked source repository |
| GitHub Actions | GitHub service terms | Cloud runner | Review current usage, automation, and acceptable-use terms |

## Fonts

The studio currently loads Google Fonts at render time:

- Bricolage Grotesque
- Fragment Mono
- Kalam

Google Fonts are generally distributed under the SIL Open Font License, but verify each font's current licence and any reserved font names. For fully offline or reproducible renders, replace them with locally stored licensed fonts and update `src/studio.config.ts`.

Reference: https://scripts.sil.org/OFL

## Voice providers

| Provider | Rights status | Kit status |
|---|---|---|
| ElevenLabs | Service terms; free plan does not provide commercial rights | Current required provider |
| Kokoro-82M | Apache-2.0 model weights according to the official model card | Recommended, not implemented |
| Edge TTS | Unofficial Microsoft endpoint; commercial rights unclear | Private prototype only |
| Piper | Engine and individual voice licences vary | Not implemented |
| MeloTTS | MIT code according to the repository; verify model/voice assets | Not implemented |
| Chatterbox / OpenVoice / Qwen3-TTS | Review current model and output terms | Not implemented |

Official voice links are recorded in `VOICE-AND-SOUND.md` and `DISCUSSION-SUMMARY.md`.

## Music and sound effects

The custom kit intentionally starts without upstream example audio.

Before using any music or SFX asset, record:

- Asset name
- Creator
- Source URL
- Licence or terms URL
- Download date
- Intended use
- Attribution requirement

Potential sources include original synthesized sound, Freesound CC0 assets, Pixabay Sound Effects, and the YouTube Audio Library. Each asset must be checked individually; the platform or library name alone is not a licence record.

## Historical and scientific sources

Most NASA text and many U.S. government works are in the public domain, but do not assume every item on a page is unrestricted. Third-party images, quotations, videos, and contractor material may have separate rights.

This kit currently uses original code-drawn visuals and text references. If external media is added later, record its source and rights in the episode ledger.

Candidate Apollo 11 sources:

- https://www.nasa.gov/mission/apollo-11/
- https://www.nasa.gov/history/alsj/a11/a11trans.html

Exact claims and quotations remain subject to `content/source-verification.md`.

## Generated assets

For every generated voice, music, or SFX asset, confirm:

- The provider terms permit the intended publication and monetization.
- No real person's voice or likeness was cloned without consent.
- The asset does not imitate a copyrighted character or protected performance.
- The final mix uses only assets with a recorded rights status.

## Release checklist

- [ ] Upstream MIT licence and notices preserved.
- [ ] Remotion licence reviewed.
- [ ] Font licences reviewed.
- [ ] Narration provider licence permits the intended use.
- [ ] Music licence permits the intended use.
- [ ] SFX licences permit the intended use.
- [ ] External media rights recorded, if any.
- [ ] Attribution added where required.
- [ ] Muse AI reviewed the rights evidence.
- [ ] Human owner approved commercial publication.
