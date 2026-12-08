# The Last 60 production kit

The studio is a vertical-native adaptation of an MIT-licensed React/SVG + Remotion engine. The engine provides the rig,
animation helpers, lighting, filters, and deterministic episode renderer. The Last 60 layer provides the Archivist,
countdown overlay, caption system, visual rules, and original seed episode.

## Core engine

| Module | Use |
|---|---|
| `src/engine/anim.ts` | `clamp`, `lerp`, easing, keyframes, seeded randomness, camera transform |
| `src/engine/rig.tsx` | One deterministic character rig, poses, expressions, and costumes |
| `src/engine/episode.tsx` | Timeline renderer, storyboard renderer, audio, grade, FX |
| `src/engine/countdown.tsx` | Last 60 timer, reconstruction label, captions, brand rail |
| `src/engine/kit.tsx` | Shared filters, skies, glows, blur, foreground depth |
| `src/engine/light.tsx` | Practical glows, cones, dust, contrast veil |
| `src/engine/ui.tsx` | Reusable labels, dials, chips, and title cards |
| `src/studio.config.ts` | 1080x1920, 30 fps master settings |

## The Archivist

The Archivist is the only required recurring character:

- Fictional keeper of the Chronarium
- Deep teal long coat, amber lining, paper-white hair, round glasses
- Calm face, precise gestures, never a comic sidekick
- Used for host shots, transitions, and the final reflection

Add or change a costume in `LOOKS` in `rig.tsx`, then render the cast sheet:

```bash
npx remotion still src/index.ts Cast out/cast.png
```

Do not use the upstream cast names or example characters as the Last 60 host. Historical people should be shown as
original silhouettes or abstract archival figures, not face imitations.

## Countdown overlay

`Last60Overlay` reads `timeline.countdown` and the current segment line. It renders:

- `THE LAST 60 SECONDS` micro-brand
- Large `T-20` style timer and progress ring
- Critical state under the configured threshold
- `DRAMATIC RECONSTRUCTION` or `DOCUMENTED COUNTDOWN` label
- Current narration as a bottom caption
- Outcome word at zero

Keep it mounted for the full episode. Do not redraw a different timer in each shot.

## Sets

The Last 60 set language is vertical and modular:

1. **Chronarium** — dark archive, vertical light slots, floating dust, amber rim.
2. **Event stage** — one graphic reconstruction of the selected moment.
3. **Schematic** — cyan technical diagram, trajectory, mechanism, or map.
4. **Impact stage** — high-contrast final image with space for the closing line.

Build each set from simple SVG geometry and visible light sources. Give every gradient/filter/clip id a unique shot id.

## Episode registry

Each episode exports `defineEpisode(...)` and is added to `src/episodes/index.ts`. The root automatically creates:

- `<Id>` — the film
- `<Id>Board` — one frame per shot at its key frame

## Scripts

Run from the studio folder:

| Script | Purpose |
|---|---|
| `voice.py` | ElevenLabs voice, word timings, pause tightening |
| `plan.py` | Resolve edit cues, write timeline and shot list |
| `stills.mjs` | Render key stills or arbitrary frames |
| `board.py` | Build captioned storyboard sheet |
| `sfx.py` | Generate/cache SFX and music, mix stems |
| `mixcheck.py` | Flag SFX/music crowding the voice |
| `motiongrid.py` | Build flipbook-style motion review grids |
| `master.py` | Render, normalize loudness, write report |

## Legacy engine assets

The upstream room sets and prop library remain available as technical reference. They were designed around a
landscape world, so do not drop them into a Last 60 vertical frame without adapting the camera, positions, and safe
areas. New Last 60 episodes should use the vertical-native staging patterns in the Apollo 11 seed.

## Adding a new event

1. Copy the Apollo 11 folder structure, not its story.
2. Replace script, facts, shots, edit, sound, and visuals.
3. Keep the countdown and caption system unchanged.
4. Reuse cached sound only when name, prompt, and duration match.
5. Register the new composition and run the full storyboard gate.

## Upstream foundation

The reusable engine derives from FreshStack's `what-if-animation` repository under the MIT licence. The original
licence is preserved in `LICENSE`; modifications and show-specific material are described in `NOTICE.md`.
