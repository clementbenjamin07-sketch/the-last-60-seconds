# The Last 60 sound

Sound should increase pressure without becoming a wall of noise. The show's signature is a **dry clock tick** that
continues under the countdown, then disappears at the turning point.

## Voice

- Calm, exact, urgent delivery; not a trailer shout.
- 45-60 words for an 18-22 second episode.
- Use one take so the read flows naturally across beats.
- Tighten pauses with `gaps`; keep a slightly longer pause before the final line.
- Check the final line against the music and impact.

## Sound vocabulary

| Sound | Use |
|---|---|
| Dry tick | Countdown changes; quiet and consistent |
| Low pulse | Pressure under the middle beats |
| Alarm/beep | Only when the event contains a real alarm or warning |
| Mechanical/radio texture | Spacecraft, engines, instruments, control rooms |
| Reverse swell | Approaching convergence or a held breath |
| Impact | The turning point; short, centered, controlled |
| Room tone | Location continuity under cuts |
| Silence | One beat before the impact or closing line |

Do not add sirens or explosions to events that did not have them. The sound design must follow the facts.

## `sound` schema

```json
{
  "clips": {
    "tick": ["a dry mechanical clock tick, short, no reverb", 0.25],
    "pulse": ["a low restrained cinematic pulse, no vocals", 4.0],
    "alarm": ["a spacecraft guidance warning tone, insistent but controlled", 1.2],
    "impact": ["a deep soft impact with a short tail, no explosion", 1.0]
  },
  "events": [
    ["f:0", "tick", 0.22, "onset"],
    ["f:180", "alarm", 0.42, "onset", "f:240"],
    ["f:555", "impact", 0.55, "peak"]
  ],
  "repeats": [
    {"at": "f:0", "clip": "tick", "n": 20, "every": 30, "gain": [0.12, 0.22], "pitch": [0.98, 1.02]}
  ],
  "music": {"clip": "pulse", "until": "f:552"},
  "levels": {"sfx_lu": -1.5, "music_lu": -12.0}
}
```

Cues use the same forms as `plan.py`: `f:123`, `s:4.2`, `S3+2`, or a word.

## Mix rules

- Land illustrative hits in the pause after the word, not on the word.
- The tick can sit under speech, but it must not mask consonants.
- Duck or cut the music before the final line.
- Keep effects sparse; silence is part of the drama.
- `master.py` targets -14 LUFS and true peaks below -1 dBTP.

## Costs and rights

The voice's exact credit cost is read from ElevenLabs history. Sound clips may only move the subscription counter, which
can lag. Re-read the counter before reporting.

The ElevenLabs free plan does not provide commercial rights. Check the current terms before monetizing the channel,
and see the repository-level `VOICE-AND-SOUND.md` for the recommended Kokoro narration path and separate SFX/music
rights workflow. Do not ship upstream example audio with this skill; the custom kit intentionally starts with an
empty sound library.
