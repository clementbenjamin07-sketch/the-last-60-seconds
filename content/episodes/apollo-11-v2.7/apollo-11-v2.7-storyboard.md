# Apollo 11 — storyboard, v2.7 — The Last 60 Seconds

**Status:** Written storyboard only. No video rendered, no Remotion run, no Kokoro run.
**Take:** v2.7 — am_michael (American male), speed 0.9, gentler gaps, faster-whisper "small" alignment.
**Voice:** `~/workspace/ai-video-resources/kokoro-test/public/apollo-11-v2.7/voice.wav` — tightened **60.88 s**.
**Word timings:** `~/workspace/ai-video-resources/kokoro-test/src/episodes/apollo-11-v2.7/words.json` — 158 entries, 0 empty, 0 zero-duration, monotonic. Last word "given" ends 60.10 s; 0.78 s of tail after it.
**Script / episode:** `apollo-11-v2.7-script.md`, `apollo-11-v2.7-episode.json` (same folder).
**Format:** 1080×1920 vertical, 30 fps, countdown T-60 to T-0, critical at T-10, label DRAMATIC RECONSTRUCTION, outcome CONTACT. Palette: deep teal, amber, ice cyan, archive black, paper; signal red for critical state. Setting: the Chronarium. Host: the Archivist. Shared countdown rail and captions throughout, except S18 where the caption is hidden and the timer is replaced by CONTACT.

## How the cuts were made

Each shot's word span is taken from the shot notes in the v2.4/v2.7 scripts and the `shots` array in `apollo-11-v2.7-episode.json`. Shot boundaries fall at the **midpoint of the pause** between the last word of one shot and the first word of the next, rounded to the nearest frame at 30 fps. Every boundary therefore lands in silence, never mid-word — except S16→S17, where there is no pause at all (see Flag 3).

The nominal `edit` frame list in `apollo-11-v2.7-episode.json` (f:0, 90, 180, 300, 450, 570, 690, 810, 930, 1050, 1170, 1290, 1380, 1470, 1560, 1650, 1710, 1770, end f:1800) was built for a 60.00-second master and **does not match the v2.7 take**. The cuts below replace it. The `fx` flashes, the shake, and the `sound` event frames in episode.json are stale for the same reason and must be retimed — see Flag 6.

## Shot table

| Shot | Beat | Time (s) | Frames (30 fps) | Dur. | Words | First → last word | T-range |
|---|---|---|---|---|---|---|---|
| S1 | 1 Hook | 0.00–2.29 | f0–f69 | 2.29 s | 0–3 (4) | July → sixty-nine | T-60.0 → T-57.7 |
| S2 | 1 Hook | 2.29–6.02 | f69–f180 | 3.73 s | 4–15 (12) | The → gone | T-57.7 → T-54.0 |
| S3 | 2 Rule | 6.02–9.13 | f180–f274 | 3.11 s | 16–24 (9) | Here → ground | T-54.0 → T-50.9 |
| S4 | 2 Rule | 9.13–13.85 | f274–f416 | 4.72 s | 25–37 (13) | Armstrong → not | T-50.9 → T-46.1 |
| S5 | 3 Escalation | 13.85–14.99 | f416–f450 | 1.14 s | 38–40 (3) | An → sounds | T-46.1 → T-45.0 |
| S6 | 3 Escalation | 14.99–16.93 | f450–f508 | 1.94 s | 41–42 (2) | Twelve-oh-two → Twelve-oh-one | T-45.0 → T-43.1 |
| S7 | 3 Escalation | 16.93–20.34 | f508–f610 | 3.41 s | 43–49 (7) | Houston → control | T-43.1 → T-39.7 |
| S8 | 3 Escalation | 20.34–26.88 | f610–f807 | 6.54 s | 50–66 (17) | Below → height | T-39.7 → T-33.1 |
| S9 | 4 Cost | 26.88–31.84 | f807–f955 | 4.96 s | 67–79 (13) | At → left | T-33.1 → T-28.2 |
| S10 | 4 Cost | 31.84–35.71 | f955–f1071 | 3.87 s | 80–87 (8) | Ninety → thirty | T-28.2 → T-24.3 |
| S11 | 4 Cost | 35.71–38.78 | f1071–f1163 | 3.07 s | 88–96 (9) | At → abort | T-24.3 → T-21.2 |
| S12 | 4 Cost | 38.78–40.34 | f1163–f1210 | 1.56 s | 97–101 (5) | There → try | T-21.2 → T-19.7 |
| S13 | 5 Choice | 40.34–42.89 | f1210–f1287 | 2.55 s | 102–109 (8) | I → times | T-19.7 → T-17.1 |
| S14 | 5 Choice | 42.89–44.63 | f1287–f1339 | 1.74 s | 110–115 (6) | I → here | T-17.1 → T-15.4 |
| S15 | 5 Choice | 44.63–47.64 | f1339–f1429 | 3.01 s | 116–125 (10) | Land → dry | T-15.4 → T-12.4 |
| S16 | 6 Change | 47.64–48.72 | f1429–f1462 | 1.08 s | 126–127 (2) | Contact → light | T-12.4 → T-11.3 |
| S17 | 6 Change | 48.72–53.34 | f1462–f1600 | 4.62 s | 128–135 (8) | Houston → landed | T-11.3 → T-6.7 |
| S18 | 7 Meaning | 53.34–60.88 | f1600–f1826 | 7.55 s | 136–157 (22) | The → given | T-6.7 → T-0 (f1800), then CONTACT hold |

Pilot cut (beats 1, 5, 6, 7): **S1, S2, S13, S15, S16, S17, S18** — see the pilot note at the end and Flag 7.

---

## Per-shot storyboard

### S1 — Beat 1 Hook — 0.00–2.29 s — f0–f69 — 69 frames
- **Words 0–3:** "July twentieth, nineteen sixty-nine." — July 0.08–0.64, twentieth 0.64–1.24, nineteen 1.40–1.73, sixty-nine 1.73–2.06.
- **Set / size:** chronarium-clock, macro. Extreme close-up of the archive clock rolling toward sixty.
- **Visual:** amber numerals on archive black; the clock hand sweeps to 60 as the date is spoken. Slow push-in, no other subject in frame. The countdown rail sits at the top, starting at T-60.
- **Archivist:** absent (voice only).
- **On-screen text:** shared caption "July twentieth, nineteen sixty-nine." Rail: T-60 → T-57.7.
- **SFX cue:** clock tick, once per second, dry, no reverb.

### S2 — Beat 1 Hook — 2.29–6.02 s — f69–f180 — 111 frames
- **Words 4–15:** "The Eagle is descending toward the Moon, with its fuel nearly gone." — The 2.51–2.59 … gone 5.31–5.79.
- **Set / size:** chronarium, wide. The Archivist opens a vertical archive slot labelled 20 JUL 1969.
- **Visual:** wide Chronarium interior, teal shadows, amber lamp light. The Archivist is seen from behind/side in silhouette as the slot slides open and the Moon is revealed inside it. This is the first sight of the Archivist — keep him a silhouette here; his face is not shown until S13.
- **Archivist:** present, silhouette, back to camera.
- **On-screen text:** caption "The Eagle is descending toward the Moon." (episode.json still says "falling" — see Flag 5; use "descending".) Rail: T-57.7 → T-54.0.
- **SFX cue:** tick continues; a soft slot-slide under "descending".

### S3 — Beat 2 Rule — 6.02–9.13 s — f180–f274 — 94 frames
- **Words 16–24:** "Here is the rule. The computer watches the ground." — Here 6.24–6.44 … ground 8.63–8.99.
- **Set / size:** chronarium-schematic, schematic. Cyan line-work diagram: EYES / COMPUTER → ARMSTRONG → HANDS.
- **Visual:** the diagram draws itself in ice cyan, one link per clause: "computer" lights the COMPUTER node, "watches the ground" lights the ground line. Flat, clean, no texture. The rail stays visible at the top.
- **Archivist:** absent.
- **On-screen text:** caption "Here is the rule." Rail: T-54.0 → T-50.9.
- **SFX cue:** tick only; a faint line-draw shimmer is optional, not required.

### S4 — Beat 2 Rule — 9.13–13.85 s — f274–f416 — 142 frames
- **Words 25–37:** "Armstrong decides. His hands move. The brain is fast. The fuel is not." — Armstrong 9.27–9.53 … not 13.48–13.74.
- **Set / size:** manual-control, close. An original silhouetted hand rests on the control switch, not yet moving.
- **Visual:** close-up, hand hovering over the switch in amber light against teal shadow. The hand does not move in this shot — the stillness is the point; the move comes in S7. Hold the composition steady so the later switch-pull reads as a change.
- **Archivist:** absent (the hand is Armstrong's silhouette, not the Archivist's).
- **On-screen text:** caption "His hands move." Rail: T-50.9 → T-46.1.
- **SFX cue:** tick only. Silence under "The fuel is not." — let the last clause land without sound.

### S5 — Beat 3 Escalation — 13.85–14.99 s — f416–f450 — 34 frames
- **Words 38–40:** "An alarm sounds." — An 13.96–14.06, alarm 14.06–14.38, sounds 14.38–14.86.
- **Set / size:** moon-descent, wide. The Eagle descends through a black sky toward a cratered horizon.
- **Visual:** wide shot, Eagle small against black, cratered horizon below in cold grey. A red program-alarm light begins flashing on the panel edge of frame. This is the shortest wide shot in the episode — see Flag 2.
- **Archivist:** absent.
- **On-screen text:** caption "An alarm sounds." Rail: T-46.1 → T-45.0.
- **SFX cue:** guidance warning tone onsets at f416 (13.85 s); signal-red flash at f416.

### S6 — Beat 3 Escalation — 14.99–16.93 s — f450–f508 — 58 frames
- **Words 41–42:** "Twelve-oh-two. Twelve-oh-one." — Twelve-oh-two 15.12–15.92 (0.80 s), Twelve-oh-one 15.92–16.72 (0.80 s).
- **Set / size:** guidance-console, insert. A program alarm lights on the guidance panel.
- **Visual:** insert of the guidance console. "1202" lights in amber, then "1201" lights beside it, in the corrected order (1202 first — the v2.6 fact fix). Each code holds for its full 0.80 s word so the viewer can read it. No other movement.
- **Archivist:** absent.
- **On-screen text:** caption "Twelve-oh-two. Twelve-oh-one." Rail: T-45.0 → T-43.1.
- **SFX cue:** alarm tone continues under both codes; tick continues.

### S7 — Beat 3 Escalation — 16.93–20.34 s — f508–f610 — 102 frames
- **Words 43–49:** "Houston says go. Armstrong takes manual control." — Houston 17.14–17.48 … control 19.64–20.18.
- **Set / size:** manual-control, close. An original silhouetted hand pulls the control switch.
- **Visual:** same set as S4, same hand — now it moves. The switch snaps down on "takes" (18.74–19.26). This is the payoff of S4's held stillness; the two shots must match in framing so the movement reads.
- **Archivist:** absent.
- **On-screen text:** caption "Armstrong takes manual control." Rail: T-43.1 → T-39.7.
- **SFX cue:** heavy mechanical toggle-switch snap at ~f556 (18.53 s, on "takes"); tick continues.

### S8 — Beat 3 Escalation — 20.34–26.88 s — f610–f807 — 197 frames
- **Words 50–66:** "Below him, a field of boulders. He flies on, looking for level ground. Aldrin reads the height." — Below 20.50–20.68 … height 26.36–26.66.
- **Set / size:** boulder-field, high-wide. The module's shadow sweeps across a field of boulders.
- **Visual:** the longest shot in the episode (6.54 s). High-wide over the boulder field; the Eagle's shadow drifts across the rocks in a slow push-in. The Aldrin line plays over the held boulder field — no cutaway to Aldrin; the height is heard, not shown, as a voice over the rocks. Keep the shadow moving through the whole shot so the hold does not go dead.
- **Archivist:** absent.
- **On-screen text:** caption "Below him, a field of boulders." Rail: T-39.7 → T-33.1.
- **SFX cue:** tick only. No music swell — the escalation is in the words and the shadow, not the sound.

### S9 — Beat 4 Cost — 26.88–31.84 s — f807–f955 — 148 frames
- **Words 67–79:** "At one hundred feet, the warning light comes on. Five percent fuel left." — At 27.11–27.23 … left 31.16–31.62.
- **Set / size:** fuel-gauge, macro. Fuel gauge needle falling to 5%, warning light on.
- **Visual:** macro on the gauge face. The needle falls steadily through the shot and settles at 5% on "Five percent" (30.04 s); the warning light comes on with "the warning light comes on" (28.29–28.95 s) and stays lit. Amber turning to signal red at the 5% mark.
- **Archivist:** absent.
- **On-screen text:** caption "Five percent fuel left." Rail: T-33.1 → T-28.2.
- **SFX cue:** tick continues; low pressure pulse under the gauge (music clip "pulse", restrained).

### S10 — Beat 4 Cost — 31.84–35.71 s — f955–f1071 — 116 frames
- **Words 80–87:** "Ninety seconds of hover. Then sixty. Then thirty." — Ninety 32.07–32.41 … thirty 35.07–35.49.
- **Set / size:** fuel-schematic, schematic. Fuel schematic: 90, then 60, then 30, in amber turning to red.
- **Visual:** schematic companion to S9. Three numbers in sequence — 90 lights on "Ninety" (32.07 s), 60 on "sixty" (33.90 s), 30 on "thirty" (35.07 s) — each in amber, the 30 in signal red. The numbers must appear exactly on their words; this is the shot where the timing matters most.
- **Archivist:** absent.
- **On-screen text:** caption "Then sixty. Then thirty." Rail: T-28.2 → T-24.3.
- **SFX cue:** tick continues; signal-red flash at f955 (31.84 s, shot start).

### S11 — Beat 4 Cost — 35.71–38.78 s — f1071–f1163 — 92 frames
- **Words 88–96:** "At thirty seconds, the rule is land or abort." — At 35.93–36.13 … abort 38.21–38.57.
- **Set / size:** engine-dust, low-wide. The descent engine pushes a bright plume toward the lunar dust; the dust is shown, not spoken.
- **Visual:** low-wide, engine plume bright against the surface, dust beginning to lift and drift across frame. The abort rule is spoken over the dust closing in — the gauge (S9/S10) and the dust (S11/S12) are the two halves of the cost, and this shot is where they meet.
- **Archivist:** absent.
- **On-screen text:** caption should read "At thirty seconds, the rule is land or abort." — episode.json still carries the S10 caption here; see Flag 4. Rail: T-24.3 → T-21.2.
- **SFX cue:** distant descent-engine rumble onsets at f1071 (35.71 s); tick continues.

### S12 — Beat 4 Cost — 38.78–40.34 s — f1163–f1210 — 47 frames
- **Words 97–101:** "There is no second try." — There 38.99–39.11 … try 39.81–40.17.
- **Set / size:** dust-haze, close. Dust haze, rocks sticking up through it as reference points.
- **Visual:** close-up inside the dust haze; rocks jut through it as the only fixed reference points. Short, heavy, single sentence — one image, no camera move, let the sentence carry it.
- **Archivist:** absent.
- **On-screen text:** caption should read "There is no second try." — episode.json still carries the S10 caption here; see Flag 4. Rail: T-21.2 → T-19.7.
- **SFX cue:** engine rumble continues under the haze; tick continues.

### S13 — Beat 5 Choice — 40.34–42.89 s — f1210–f1287 — 77 frames
- **Words 102–109:** "I have watched this landing a hundred times." — I 40.51–40.63 … times 42.21–42.75.
- **Set / size:** chronarium, medium. The Archivist, waist-up, timer still visible, face the brightest shape.
- **Visual:** first full sight of the Archivist's face — medium, waist-up, Chronarium behind him, the countdown timer still visible in frame. His face is the brightest shape in the shot, as the note requires. He is not looking at camera; he is looking at the record. This is the participant turn: the narrator becomes a person with a stake.
- **Archivist:** present, face visible for the first time.
- **On-screen text:** caption "I have watched this landing a hundred times." Rail: T-19.7 → T-17.1.
- **SFX cue:** tick continues; music pulse drops low under his voice.

### S14 — Beat 5 Choice — 42.89–44.63 s — f1287–f1339 — 52 frames
- **Words 110–115:** "I still hold my breath here." — I 43.03–43.15 … here 44.13–44.41.
- **Set / size:** chronarium, close. Close-up of the Archivist's eyes, holding his breath.
- **Visual:** close-up, eyes only, holding still. No blink, no camera move. The held breath is the whole shot — the countdown keeps ticking behind him, but he does not move.
- **Archivist:** present, eyes close-up.
- **On-screen text:** caption "I still hold my breath here." Rail: T-17.1 → T-15.4.
- **SFX cue:** tick continues; music drops out entirely under the held breath.

### S15 — Beat 5 Choice — 44.63–47.64 s — f1339–f1429 — 90 frames
- **Words 116–125:** "Land in the rocks, or keep flying and run dry?" — Land 44.86–45.10 … dry 47.08–47.40.
- **Set / size:** boulder-field, high-wide. The boulder field below, held with tick only after the question.
- **Visual:** back to the boulder field, same set as S8 but a different framing — lower, closer to the rocks, so the choice reads as a place, not a landscape. The question is spoken over the rocks; after "dry?" (47.40 s) there is 0.48 s of tick-only silence before the cut to S16. (The v2.4 note says the field is "held for two seconds with tick only" — in the v2.7 take the post-question silence is 0.48 s, not two seconds; the hold is the shot itself, not a silent tail. See the verification notes.)
- **Archivist:** absent.
- **On-screen text:** caption "Land in the rocks, or keep flying and run dry?" Rail: T-15.4 → T-12.4.
- **SFX cue:** tick only; the 0.48 s gap after "dry?" (f1422–f1429) is tick only, no music.

### S16 — Beat 6 Change — 47.64–48.72 s — f1429–f1462 — 33 frames
- **Words 126–127:** "Contact light." — Contact 47.88–48.24, light 48.24–48.72.
- **Set / size:** contact-light, macro. A contact probe reaches the surface and the blue light snaps on.
- **Visual:** macro on the probe tip touching the surface; the blue contact light snaps on at "Contact" (47.88 s). One moment, one image — the shortest shot in the episode alongside S5. The light is ice cyan/blue, the only cool flash in the sequence.
- **Archivist:** absent.
- **On-screen text:** caption "Contact light." Rail: T-12.4 → T-11.3.
- **SFX cue:** soft probe tap + clean confirmation chime at f1429 (47.64 s); ice-blue flash at f1429. The cut to S17 falls exactly on the word boundary at 48.72 s — see Flag 3.

### S17 — Beat 6 Change — 48.72–53.34 s — f1462–f1600 — 138 frames
- **Words 128–135:** "Houston, Tranquility Base here. The Eagle has landed." — Houston 48.72–49.86 (1.14 s, the longest word in the take), Tranquility 49.86–50.72, Base 50.72–51.04, here 51.04–51.46, The 51.91–52.03, Eagle 52.03–52.37, has 52.37–52.65, landed 52.65–53.11.
- **Set / size:** tranquility, wide. The Eagle rests on the surface as radio rings cross the sky.
- **Visual:** wide, the Eagle at rest on the surface, radio rings expanding across the sky in time with the call — one ring per clause, the largest on "landed" (52.65 s). A small impact shake on the cut in (f1462, 8 frames) settles the lander into frame. **Critical state:** the countdown rail hits T-10 at 50.00 s (f1500), inside this shot, during "Tranquility" — the rail turns signal red at f1500 and stays red.
- **Archivist:** absent.
- **On-screen text:** caption "Houston, Tranquility Base here. The Eagle has landed." Rail: T-11.3 → T-6.7, turning red at T-10 (f1500).
- **SFX cue:** deep soft landing impact at f1462 (48.72 s) with an 8-frame shake; radio-ring shimmer under the call; tick continues.

### S18 — Beat 7 Meaning — 53.34–60.88 s — f1600–f1826 — 226 frames
- **Words 136–157:** "The Moon is no longer unreachable, because one man chose the ground he could land on, not the ground he was given." — The 53.56–53.74 … given 59.82–60.10. "man" 56.34–56.64, "unreachable" 54.86–55.64.
- **Set / size:** chronarium-end, title. The Archivist closes the archive; the show mark resolves.
- **Visual:** back in the Chronarium. The Archivist closes the archive slot; the show mark resolves on screen; the countdown timer is replaced by CONTACT. The shared caption is hidden on this shot, as in the original seed — the closing line is carried by the voice and the end card alone. On-screen: "THE LAST 60 SECONDS / APOLLO 11: TOUCHDOWN" and CONTACT.
- **Archivist:** present, closing the archive.
- **On-screen text:** caption hidden. End card + CONTACT. Rail: T-6.7 → T-0 at 60.00 s (f1800); from f1800 to f1826 the rail is gone and CONTACT is held.
- **SFX cue:** tick until f1800, then silence. The last word "given" ends at 60.10 s; the remaining 0.78 s (f1803–f1826) is tick-only CONTACT hold, then the episode ends at f1826.

---

## Pilot cut (20-second version)

Beats 1, 5, 6, 7 only — shots **S1, S2, S13, S15, S16, S17, S18**, cut from the same voice take. 72 words (16 + 24 + 10 + 22).

| Pilot shot | Time in full episode | Length |
|---|---|---|
| S1 | 0.00–2.29 | 2.29 s |
| S2 | 2.29–6.02 | 3.73 s |
| S13 | 40.34–42.89 | 2.55 s |
| S15 | 44.63–47.64 | 3.01 s |
| S16 | 47.64–48.72 | 1.08 s |
| S17 | 48.72–53.34 | 4.62 s |
| S18 | 53.34–60.88 | 7.55 s |
| **Total** | | **24.81 s** |

The pilot as defined runs 24.81 s from the v2.7 timings, not ~20 s — see Flag 7.

---

## Verification

Checked against `words.json` (158 entries) and `voice.wav` (60.88 s, ffprobe-verified in the parent's earlier check):

- **Coverage:** shots are contiguous 0.00–60.88 s (f0–f1826), no gaps, no overlaps. Every boundary falls in a pause between words, except S16→S17 (0.00 s pause — Flag 3).
- **Word coverage:** shot word spans are contiguous 0–157 with no word used twice and none skipped. Beat word counts from episode.json: 16 + 22 + 29 + 35 + 24 + 10 + 22 = 158. ✓
- **Closing:** S18 ends on CONTACT. The rail reaches T-0 at 60.00 s (f1800) inside S18; the final 0.88 s (f1800–f1826) is the CONTACT hold. Last spoken word "given" ends 60.10 s, inside the hold.
- **Critical state:** T-10 falls at 50.00 s (f1500), inside S17 during "Tranquility" (49.86–50.72). The rail must turn signal red at f1500.
- **Pauses at cuts:** 0.22–0.48 s at every boundary except S16→S17 (0.00 s). All cuts were placed at pause midpoints, so no word is clipped by a cut.
- **Longest word:** "Houston" 1.14 s (48.72–49.86, S17) — the radio rings in S17 are timed to it.
- **Shot-count check:** 18 shots, S1–S18, matching the `shots` array in episode.json. Shot sets/sizes/captions above follow episode.json except where a caption or note is flagged stale (Flags 4 and 5).

## Flags and proposed fixes

### FLAG 1 — The 1800-frame master is too short for the v2.7 take (must fix before render)
`apollo-11-v2.7-episode.json` says `"end": "f:1800"` (60.00 s), but the tightened voice take is 60.88 s (f1826) and the last word "given" runs 59.82–60.10 s. Rendering at 1800 frames would cut "given" mid-word and lose the CONTACT hold entirely.
**Fix:** render 1826 frames. The rail reaches T-0 at f1800 inside S18 as designed; f1800–f1826 is the CONTACT hold. No script or voice change. Update `"end"` to `"f:1826"` in episode.json before the render.

### FLAG 2 — S5 is too short to establish its visual (1.14 s / 34 frames)
S5 is a wide establishing shot of the Eagle descending over a cratered horizon, but it lasts 1.14 s — not enough for a viewer to read a wide landscape in one glance.
**Fix (choose one):** (a) Keep the cut as an intentional shock cut — the format runs at ~27–30 cuts/minute, so a 34-frame cut is in character — but change S5's visual from a wide establishing shot to a tight shot of the Eagle against black sky, which reads in one glance. (b) Merge S5 and S6 into a single 3.08 s shot (13.85–16.93 s): wide descent with the alarm light flashing in frame, alarm codes carried by the caption. Recommended: (a) for the stills pass — it keeps all 18 shots and the alarm beat's punch.

### FLAG 3 — S16 is 1.08 s and the S16→S17 cut has no pause (tight, keep with care)
S16 ("Contact light.") is 33 frames, and "light" ends at 48.72 s exactly where "Houston" begins — a 0.00 s gap. The cut must be a hard cut on f1462, with no crossfade and no frame of overlap, or "Houston" (1.14 s) will bleed across it.
**Fix:** no script or voice change. Keep the cut, but the stills/render must hit f1462 exactly, and the contact chime and impact must not overlap: chime peaks at f1429, impact at f1462.

### FLAG 4 — S11 and S12 captions in episode.json are stale (caption fix only)
Both carry "Then sixty. Then thirty." — but those words are spoken in S10. S11 speaks the abort rule and S12 speaks "There is no second try."
**Fix:** S11 caption → "At thirty seconds, the rule is land or abort." S12 caption → "There is no second try." Caption text only; no script, voice, or timing change.

### FLAG 5 — S2 caption and S3 note in episode.json are stale (wording fix only)
S2's caption still says "The Eagle is falling toward the Moon." — v2.4 changed "falling" to "descending". S3's note still says "computer sees ground" — v2.4 changed "sees" to "watches".
**Fix:** update both wordings in episode.json to match the v2.7 script. No timing change.

### FLAG 6 — All fx and sound event frames in episode.json are stale (retime before render)
The `fx` flashes, the shake, and the `sound` event frames were built for the nominal 1800-frame plan and do not match the v2.7 word timings.
**Fix:** retime to the v2.7 cuts — alarm onset and red flash f416 (S5 start); switch snap ~f556 (S7, on "takes"); engine rumble onset f1071 (S11 start); contact chime and blue flash f1429 (S16 start); impact and 8-frame shake f1462 (S17 start); end-card amber flash f1600 (S18 start); music pulse until f1826, not f1760. Tick repeats every 30 frames from f0 as before.

### FLAG 7 — The pilot cut runs 24.81 s, not ~20 s
S1 + S2 + S13 + S15 + S16 + S17 + S18 from the v2.7 timings totals 24.81 s, because am_michael is slower than the voice the ~20 s estimate assumed and S18 alone is 7.55 s.
**Fix:** in the pilot cut only, hold S18's end card for ~3 s instead of the full 7.55 s (cut the pilot at ~f1690), landing the pilot at ~20.3 s. Alternatively accept a ~25 s pilot. Recommended: the shorter S18 hold — the pilot is a test, and 20 s is the format.

### Note — S8 is a 6.54 s hold (longest shot, no fix needed)
197 frames, 17 words, the Aldrin line over a held boulder field. Fine as the escalation hold, but the still must keep the shadow moving through the whole shot or the hold goes dead. Slow push-in, shadow sweeping, no static frame.

### Note — S18 is a 7.55 s hold (longest shot, no fix needed)
226 frames, 22 words plus a 0.78 s tail. Fine as the meaning beat plus end card, but the Archivist's closing action and the resolving show mark must carry the last two seconds after the voice ends at 60.10 s.

---

## Flags summary

| # | Severity | Shot(s) | Issue | Fix |
|---|---|---|---|---|
| 1 | Must fix before render | S18 / master | episode.json end f:1800 is 0.88 s short of the 60.88 s take; "given" would be cut mid-word | Render 1826 frames; update `"end"` to `"f:1826"` |
| 2 | Fix at stills | S5 | 1.14 s wide establishing shot cannot be read | Tighten S5 to a close shot of the Eagle, or merge S5+S6 |
| 3 | Careful, keep | S16→S17 | 1.08 s shot; cut falls on a 0.00 s word boundary | Hard cut exactly on f1462; chime f1429, impact f1462 |
| 4 | Caption fix | S11, S12 | Captions still read "Then sixty. Then thirty." (spoken in S10) | S11 → abort-rule caption; S12 → "There is no second try." |
| 5 | Wording fix | S2, S3 | Caption/note still use "falling" / "sees" (v2.4 changed both) | Update to "descending" / "watches" |
| 6 | Retime before render | All fx/sound | All fx and sound event frames are nominal, not v2.7 timings | Retime per Flag 6 table |
| 7 | Pilot only | Pilot cut | Pilot totals 24.81 s, not ~20 s | Shorten the S18 hold in the pilot to ~3 s |

**Ready for stills/rendering?** Yes, with Flags 1, 4, 5 and 6 applied first — all four are episode.json corrections, not script or voice changes. Flags 2, 3 and 7 are decisions for the stills/render pass, not blockers. No flag requires re-recording the voice or changing the script.
