# Pilot to long — two tiers, one production

## The problem
Ifverse breaks out in 7-minute long-form. Last 60 was 20-second Shorts only. Shorts are good for discovery and hard to earn from. Long-form is where retention, watch time, and the moral climax live.

Do not jump to long-form. Build it in tiers, reusing the same rig, sets, facts, and voice take.

## Tier 1 — Short pilot — 20 seconds
- Vertical 1080x1920, 30 fps
- Beats 1, 5, 6 and 7 only, cut from the 60-second voice take
- 75 words for Apollo 11 v2, about 20 seconds after tightening
- Shots S1, S2, S13, S15, S16, S17, S18 only
- Purpose: test a topic. Does the hook land? Does the choice read? Does anyone comment, save, or share?
- Publish the pilot first if you want an early test. It is a test, not a second episode.

## Tier 2 — Main episode — 60 seconds
- Vertical first, 1080x1920, 30 fps, 1800 frames
- All 7 beats, 152 words, 18 shots for Apollo 11 v2
- Landscape composition kept available — do not lock the studio to vertical only. The upstream engine has landscape sets, and a landscape 60-second version is a cheap second cut.
- Purpose: the main channel format. This is what "The Last 60 Seconds" now means.
- Publish only after Muse AI review and human final approval, with facts verified.

## Tier 3 — Long expansion — 2-3 minutes, later only
- Landscape 1280x720, 24 fps, matching the Ifverse sample format
- Reuse the 60-second storyboard, voice take, and sets. Add:
  - A longer escalation: three demos, not one — for Apollo 11, that could be alarms, boulder field, dust, in sequence
  - A longer cost section: fuel, visibility, and the abort rule, with the schematic
  - A longer choice section: Houston's calls, Aldrin's altitude calls, Armstrong's silence
  - A teaser for the next episode, in the Ifverse style: a black car, a next test, a question in the comments
- Do not build Tier 3 until a 60-second episode passes review and the pilot gets a response. No work is scheduled for Tier 3 in this folder.
- If Tier 3 is built, it needs its own fact check and its own storyboard gate. Do not stretch the 60-second script by slowing the voice down.

## Reuse rules
- One voice take per episode. Cut the pilot from it, do not re-record.
- One storyboard per episode. The pilot uses a subset of the same stills, the long version adds stills, it does not redraw the pilot stills.
- One fact ledger per episode. The pilot, the main, and the long version share the same episode.json facts.
- One Archivist rig. No new hero for a longer cut.
- Cache every generated voice and sound file, so script tweaks do not require regeneration unless the text changes.

## Publishing order for Apollo 11 v2
1. Local Kokoro test, storyboard, silent master
2. Manual GitHub Actions run, Muse AI review
3. Publish the 20-second pilot, record views, completion, comments, saves
4. If the pilot works, publish the 60-second main
5. Only then consider a Tier 3 expansion for the next topic, not for Apollo 11 first
