# Last 60 — Optimisations v2
Date: 2026-12-08
Status: Written, not yet rendered or tested. These files sit beside the original kit until the Apollo 11 v2 test passes.
Author note: Benjamin built the original kit with an AI agent in LMArena. Nothing in the format was locked in. These changes keep the style and the cheap, code-drawn engine, and change the story shape.

## What we learned from the sample

Ifverse, "What If Your Reaction Time Was 10x Faster?" — 7 min 13 sec, 1280x720, 24fps, 705 words.

Its structure is not just demos. It is:
Hook (impossible catches) → Rule (brain faster, muscles not) → Escalating demos (everyday, gaming, sports) → Cost (false start, headaches, hunger, boredom) → Moral climax (World Cup final, choose the ball boy over winning) → Teaser / CTA.

The Last 60 seed, Apollo 11, 20 sec, 10 shots, 57 words, was all triumph. No rule to learn, no cost, no choice. That is the gap to fix.

## The five optimisations, decided

### 1. Add a cost / dilemma beat
Old formula: 5 beats — Hinge, Lock, Pressure, Convergence, Change.
New formula: 7 beats for the 60-second version — Hook, Rule, Escalation, Cost, Choice, Change, Meaning. See V2-FORMULA.md.

The choice must be real and sourced, not invented. For Apollo 11 it is fuel: land in the boulder field, or keep flying and risk running out. Houston calls "Sixty seconds" then "Thirty seconds". That is the dilemma, in the transcript.

### 2. Fix the name / length mismatch
"The Last 60 Seconds" was 18-22 seconds long, counting down from 20.
v2 is a true 60-second episode, counting down from 60 to 0, critical at 10.

The 20-second vertical is kept as the pilot / Short cut — same script beats 1, 5, 6 and 7, tightened. See PILOT-TO-LONG.md.
No rename is needed once the main episode really is 60 seconds.

Targets for v2:
- 60 seconds, 1080x1920, 30 fps, 1800 frames
- About 145-155 words, about 2.5 words per second after pause tightening
- 18-20 shots, about 18-20 cuts per minute in the opening, faster in the final 15 seconds
- Countdown rail visible throughout, turning amber to red at T-10
- Label: DRAMATIC RECONSTRUCTION throughout, unless a timing is documented

### 3. Pilot-to-long, in two tiers
Tier 1 — Short pilot: 20 seconds, vertical, beats 1 / 5 / 6 / 7 only. Use it to test a topic.
Tier 2 — Main episode: 60 seconds, vertical first, landscape composition kept available. Same rig, same sets, same facts, expanded escalation and cost.
Tier 3 — Later, only for winners: 2-3 minute landscape expansion, reusing the same storyboard and voice take. Do not build Tier 3 until a 60-second episode passes review.

This matches how Ifverse works — a pilot breaks out, sequels decay — without copying its titles, hero, or superpower premise.

### 4. Make the Archivist a participant, not just a narrator
Old: he opens an archive slot and closes it.
New: he is the keeper who chose this moment to preserve, and he says why. He has a stake in the choice.

His new lines in Apollo 11 v2:
- Opening: "I kept this one because I almost lost it."
- Before the choice: "I have watched this landing a hundred times. I still hold my breath here."
- Closing: "The Moon is no longer unreachable — because one man chose the ground he could land on, not the ground he was given."

He stays calm, exact, and urgent. He never becomes a comic sidekick, and he never claims to have been there. Historical people are still shown as original silhouettes, never face imitations.

Voice: audition af_heart and bm_george on the closing line first, as in the Kokoro plan. Pick on tone, record the winner in episode.json under voice.kokoro.

### 5. Keep the visual differentiation
Keep, unchanged:
- Teal / amber / ice cyan Chronarium, not Ifverse purple / orange dusk
- Countdown rail, reconstruction label, captions that carry the story with sound off
- Storyboard before animation, facts before voice, deterministic animation, one fresh session per episode
- Code-drawn rig — the same function draws the Archivist in every shot

Use the schematic set more, like Ifverse uses "EYES → BRAIN". For Apollo 11 v2 the schematic is "FUEL → GROUND": a simple fuel gauge, a boulder field diagram, and the 60 / 30 second calls.

## What changed in the files in this folder

- V2-FORMULA.md — the revised 7-beat formula, script rules, topic rules, and quality gates
- apollo-11-60s-script.md — the full 60-second Apollo 11 script, with beats, timing, and shot notes
- apollo-11-v2-episode.json — the structured episode file in the original schema, countdown 60 to 0, 18 shots, facts with fuel sources
- ARCHIVIST-V2.md — the Archivist's new role, lines, and casting / voice guidance
- PILOT-TO-LONG.md — how the 20-second Short, the 60-second main, and a later long version reuse each other
- KOKORO-V2-NOTE.md — what the 60-second script changes for the Kokoro adapter test

## What did NOT change

- The engine, rig, sets, and Remotion rendering approach
- The fact rule: every claim needs a source in episode.json, exact quotations only when verified, otherwise paraphrase
- The commercial rule: Kokoro is the voice path for publishing, ElevenLabs free is prototype only
- The review rule: Muse AI PASS / FAIL / NEEDS_REVIEW, then human final approval. A successful workflow exit is not approval.
- The no-card prototype constraint: GitHub Actions on a public repo, no Oracle, no always-on local machine

## Fuel facts — read this before you use the script

The dilemma in Apollo 11 v2 is fuel, and the numbers are easy to get wrong. Use only the calls as heard, and label the rest as reconstruction.

What the sources support:
- At about 100 feet, the fuel quantity warning light came on, indicating only 5% fuel remaining, giving about 90 seconds of hover time left. With 60 seconds of fuel remaining, they were down to about 40 feet and dust was obscuring visibility. Source: NASA, 50 Years Ago: One Small Step, One Giant Leap.
- Mission Control thought at landing there were just 17 seconds of fuel left. Post-mission analysis showed sloshing in the fuel tank caused the gauge to give an inaccurate reading. Eagle actually had about 45 seconds of fuel left when it touched down. Source: Lunar and Planetary Institute, Apollo 11 Mission.
- Houston called "60 seconds" then "30 seconds" of fuel left before a mandatory abort, and Armstrong shut down the engine with about 20 seconds' worth of fuel remaining in real-time terms. Source: Scientific American, on Armstrong and the landing.

Script rule from this: say "Sixty seconds" and "Thirty seconds" as calls heard in the headset. Do not say "17 seconds left" as a fact at touchdown without the post-mission correction, and do not say "45 seconds" as if Houston knew it at the time. The episode.json facts record all three, with the distinction.

## Test plan, in order

1. Read the v2 script aloud. 60 seconds, calm and urgent. Cut words, do not speed up the voice to fit.
2. Local Kokoro test on Apollo 11 v2: generate the voice, check word timings, check total tightened duration is 58-62 seconds. The Kokoro adapter in ../kokoro-voice-adapter/ needs no change except the longer script — it reads script, gaps, and voice.kokoro from episode.json.
3. Storyboard the 18 shots, self-check against the look checklist, fix stills before animation.
4. Render a silent 60-second master locally first, then add voice and sound.
5. Only then do a manual GitHub Actions run, with Muse AI review of the artifact.
6. Publish only the 20-second Short pilot first, if you want an early test. Publish the 60-second main only after it passes review and the facts are verified.

## Open decisions left for Benjamin

- Voice: af_heart or bm_george for the Archivist? Audition both on the closing line.
- Length: is 60 seconds the main format, or is 20 seconds still the main and 60 seconds the expansion? This folder assumes 60 seconds is main.
- Long-form: do you want Tier 3 at all, or stop at 60 seconds? No work is scheduled for Tier 3 in this folder.
- Next topic after Apollo 11 v2: Apollo 13 is the natural next choice test — power up or freeze — and it fits the new cost / dilemma beat well.
