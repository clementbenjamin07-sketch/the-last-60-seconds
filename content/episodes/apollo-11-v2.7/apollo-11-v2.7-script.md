# Apollo 11 — 60-second version, v2.7
Format: The Last 60 Seconds v2.7 — the final 2-word trim of the fact-fixed v2.6
Duration target: 58-62 seconds tightened, 1080x1920, 30 fps, 1800 frames
Countdown: T-60 to T-0, critical at T-10
Label: DRAMATIC RECONSTRUCTION
Total script: 158 words, all spoken, no standalone em-dash tokens
Voice: Kokoro am_michael (American male, the chosen Archivist voice), speed 0.9, gentler gaps

## Why v2.7 exists

v2.6 (am_michael, 160 words, speed 0.9, gentler gaps) was end-to-end
PASS with timings CLEAN after faster-whisper "small" re-alignment
(base had collapsed 6 words, including five in the closing line), but
duration FAIL by 0.31 s: raw 64.03 s, tightened 62.31 s. am_michael at
160 words has now landed 62.22-62.31 s tightened across two takes
(v2.5 62.22 s, v2.6 62.31 s), so the overshoot is systematic, not one
bad swing — a fresh identical re-run was unlikely to land under 62 s
by luck alone. The cheapest fix is a 1-2 word trim, worth about 0.8 s
of speech at ~150 wpm, expected tightened ~61.5 s.

## The two cuts (2 words total, both adverbs, no fact loss)

1. **Beat 1 — drop "now".** "with its fuel now nearly gone" ->
   "with its fuel nearly gone" (17 -> 16 words). "now" adds nothing
   the countdown rail (T-60) does not already say, and the sentence
   reads identically without it.
2. **Beat 3 — drop "aloud".** "Aldrin reads the height aloud." ->
   "Aldrin reads the height." (30 -> 29 words). "reads the height"
   already implies calling it out to Armstrong; "aloud" is redundant
   with the callout itself.

No change to any fact, to the Choice line, or to the closing line.
All other beats, shots, countdown, voice and gaps are identical to
v2.6. The v2.6 fact fixes (alarm order 1202 then 1201, the Bingo
rule in Beat 4, the fuel-clock fix in Beat 1) are unchanged.

## Full script

### Beat 1 — Hook — 0-5 s — T-60 to T-55
"July twentieth, nineteen sixty-nine. The Eagle is descending toward the Moon, with its fuel nearly gone."
16 words

Shot notes: S1 macro archive clock rolling to 60. S2 wide Chronarium, the Archivist opens a vertical slot labelled 20 JUL 1969.

### Beat 2 — Rule — 5-12 s — T-55 to T-48
"Here is the rule. The computer watches the ground. Armstrong decides. His hands move. The brain is fast. The fuel is not."
22 words

Shot notes: S3 schematic — EYES / COMPUTER → ARMSTRONG → HANDS, in cyan line work. S4 close-up, silhouetted hand on the control switch, not yet moving.

### Beat 3 — Escalation — 12-26 s — T-48 to T-34
"An alarm sounds. Twelve-oh-two. Twelve-oh-one. Houston says go. Armstrong takes manual control. Below him, a field of boulders. He flies on, looking for level ground. Aldrin reads the height."
29 words

Shot notes: S5 wide moon descent, Eagle over a cratered horizon. S6 insert guidance console, a program alarm lights on the panel. S7 close-up hand pulling the switch. S8 high-wide, the module's shadow sweeps across a field of boulders. The Aldrin line plays over S8, holding the boulder field.
Fact note: "Aldrin reads the height" is a paraphrase of his altitude callouts in the mission transcript. It is not a quotation, and no specific altitude figure is quoted. See the fact in apollo-11-v2.7-episode.json. The first alarm heard was 1202, then 1201.

### Beat 4 — Cost — 26-41 s — T-34 to T-19
"At one hundred feet, the warning light comes on. Five percent fuel left. Ninety seconds of hover. Then sixty. Then thirty. At thirty seconds, the rule is land or abort. There is no second try."
35 words

Shot notes: S9 macro fuel gauge, needle falling to 5%. S10 schematic fuel gauge with 90 / 60 / 30 calls. S11 low-wide engine plume pushing dust across the surface — the dust is shown, not spoken. S12 close-up, dust haze, rocks sticking up through it as reference points. The abort line plays over S10-S11, as the gauge and the dust close in.
Fact note: "At thirty seconds, the rule is land or abort." states the Bingo flight rule behind the 60 / 30 second calls: land in 20 seconds or abort. It is not a quotation — Houston never said "abort" on the loop during the descent.

### Beat 5 — Choice — 41-48 s — T-19 to T-12
"I have watched this landing a hundred times. I still hold my breath here. Land in the rocks, or keep flying and run dry?"
24 words

Shot notes: S13 medium Archivist, waist-up, timer still visible, face the brightest shape. S14 close-up Archivist's eyes, then cut to S15 — the boulder field below, held for two seconds with tick only.

### Beat 6 — Change — 48-51 s — T-12 to T-9
"Contact light. Houston, Tranquility Base here. The Eagle has landed."
10 words

Shot notes: S16 macro contact probe, blue light snaps on. S17 wide Tranquility, the Eagle rests on the surface as radio rings cross the sky. Impact flash, then silence.

### Beat 7 — Meaning — 51-58 s — T-9 to T-0, end card held to 60
"The Moon is no longer unreachable, because one man chose the ground he could land on, not the ground he was given."
22 words

Shot notes: S18 title / end card, the Archivist closes the archive, show mark resolves, timer replaced by CONTACT. Hide the shared caption on this shot, as in the original seed.

## Word count check

16 + 22 + 29 + 35 + 24 + 10 + 22 = 158 words, all spoken, no em-dash entries. Verified from apollo-11-v2.7-episode.json (sum of script beat word counts).

## Short pilot cut — 20 seconds

Beats 1, 5, 6 and 7 only, cut from the same voice take. 72 words (16 + 24 + 10 + 22), about 20 seconds after tightening. Shots S1, S2, S13, S15, S16, S17, S18 only.

## What to check in the test

1. Tightened duration 58-62 s — the pass criterion that failed by 0.31 s in v2.6.
2. words.json has 158 entries, no empty entries, no zero-duration words. Align with faster-whisper "small" (v2.6 proved "small" fixes the closing-line collapse that "base" produces on this take — use "small" from here on for am_michael).
3. Spot-check the opening, "Ninety", "Tranquility", "Twelve-oh-two / Twelve-oh-one" in the corrected order, and the closing line ("is / no / longer / unreachable / man / chose" all real).
4. Listen at phone volume and earbuds, especially the trimmed Beat 1 hook ("with its fuel nearly gone") and the trimmed Beat 3 line ("Aldrin reads the height.").
5. If this take passes duration and timings, it is storyboard-ready: the next step is storyboarding the 18 shots on this words.json.
