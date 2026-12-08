# Kokoro — what v2 changes

The adapter in ../kokoro-voice-adapter/ needs no code change for v2. It reads script, gaps, and voice.kokoro from episode.json, and it writes the same words.json shape that plan.py expects.

What changes is the test:

## Apollo 11 v2 test, new numbers
- Script: 152 words, 7 beats, not 57 words
- Expected raw take: about 56-60 seconds at speed 1.0, at a natural 150-160 words per minute
- Expected after tightening: 58-62 seconds, matching the 1800-frame / 60.0-second master
- Pass criteria: all 152 words in words.json, in order, monotonic start times, no word longer than about 0.8 seconds, total tightened duration 58-62 seconds, and a listen-through at phone volume and earbuds for "Tranquility", "nineteen sixty-nine", "Armstrong", and "Twelve-oh-one / Twelve-oh-two"
- Fail criteria: word count not 150, any word timed more than about 0.25 seconds off on a spot-check at start, middle, and end, or duration outside 58-62 seconds after tightening. If it fails, first try model small instead of base for faster-whisper; only then consider WhisperX.

## Short pilot test
- Cut the pilot from the same 60-second take. Do not generate a second voice take for the pilot.
- Pilot script: 75 words, beats 1, 5, 6, 7. Expected about 20 seconds after tightening.
- If the 60-second take passes, the pilot should pass by cutting, not by re-recording.

## Voice audition
Audition af_heart and bm_george on the same line, before the full test:
"Contact light. Houston, Tranquility Base here. The Eagle has landed."
Then audition the winner on the closing line:
"The Moon is no longer unreachable — because one man chose the ground he could land on, not the ground he was given."
Record the winner in apollo-11-v2-episode.json under voice.kokoro, e.g. {"voice": "af_heart", "speed": 1.0}.

## GitHub Actions
The wiring in KOKORO-PLAN.md still applies, with one change: cache the Kokoro weights and the faster-whisper base model between runs, and expect the alignment step to take a little longer on a 60-second take — still well under a minute on CPU, still not the bottleneck. The 90-minute workflow timeout, if it bites, will be the model / render steps, not voice.

## What v2 does not change for voice
- Kokoro solves narration rights only. It does not solve music or SFX rights.
- Do not label an episode commercially cleared until narration, music, SFX, fonts, and source facts have all been checked.
- ElevenLabs free remains prototype only.
