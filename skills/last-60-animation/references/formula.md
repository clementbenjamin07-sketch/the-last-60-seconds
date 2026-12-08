# The Last 60 formula

The show is about the instant before something changes. It is not a biography, a list, or a hypothetical superpower
story. Each episode selects one documented historical or scientific turning point and compresses its final pressure
cooker moment into roughly twenty seconds.

The title is the format promise: the audience feels the last minute closing in. The actual short is usually a
**dramatic reconstruction**, not an exact real-time countdown.

## The five beats

| Beat | Time | Job | On-screen behavior |
|---|---|---|---|
| 1. The hinge | 0-2 s | Name the event and the stake | A sharp image, date/location, countdown appears |
| 2. The lock | 2-6 s | Establish what is about to happen and what can stop it | Wide or schematic shot; countdown becomes the visual spine |
| 3. The pressure | 6-12 s | Escalate with two or three specific obstacles | Faster cuts, alarms, narrower framing, timer under 12 |
| 4. The convergence | 12-18 s | Show the decisive actions collapsing toward one point | Timer under 5, red/amber critical state, sound thins |
| 5. The change | 18-20 s | Land the event and give it meaning | Impact, silence, one clear closing line, brand resolve |

A 20-second episode usually has 9-12 shots. The countdown is not a substitute for storytelling: every visible number
must be motivated by the edit and the narration.

## Script rules

- **Present tense, active verbs, short sentences.** "The module falls." beats "The module was descending."
- **One event, one pressure, one change.** Do not summarize a whole career or war.
- **Concrete pictures.** A hand, a gauge, a door, a wave, a shadow. If a line needs a paragraph of explanation, rewrite it.
- **45-60 words.** About 2.5-3 words per second after pause tightening.
- **One sourced factual spine.** Use additional facts only when they are necessary and sourced.
- **No invented internal monologue.** Do not claim what a historical figure thought unless a reliable source says so.
- **Quotations must be exact.** Prefer paraphrase when the exact wording is uncertain.
- **End with consequence.** The last line explains why the moment mattered, not just what happened.
- **No false precision.** Use "seconds", "moments", or a reconstructed timer unless the exact interval is documented.

## Countdown modes

```json
"countdown": {
  "start": 20,
  "end": 0,
  "critical": 5,
  "time_basis": "dramatic_reconstruction",
  "label": "DRAMATIC RECONSTRUCTION"
}
```

- `dramatic_reconstruction`: default. The countdown is an editing device. The label stays visible in small type.
- `documented`: use only when the exact final interval is supported by a source. Cite that source in `facts`.

Never label a compressed countdown as "the actual final 20 seconds" unless the source proves it.

## Topic selection

Strong topics have:

- A clear before/after consequence
- A visible mechanism or action
- A short, verifiable timeline
- A decisive human or scientific choice
- A meaningful final image

Avoid topics that require many characters, long explanations, graphic violence, or unsupported conspiracy claims.
Historical figures may be named in narration, but visuals should use original silhouettes and archival abstraction rather
than imitating a real person's face.

## `episode.json`: script and fact schema

```json
{
  "id": "Apollo11",
  "slug": "apollo-11",
  "topic": "Apollo 11's final descent to the Moon",
  "title": ["THE LAST 60 SECONDS", "APOLLO 11: TOUCHDOWN"],
  "countdown": {
    "start": 20,
    "end": 0,
    "critical": 5,
    "time_basis": "dramatic_reconstruction",
    "label": "DRAMATIC RECONSTRUCTION"
  },
  "script": [
    {"beat": "1 hinge", "text": "July twentieth, nineteen sixty-nine."},
    {"beat": "2 lock", "text": "The Eagle is falling toward the Moon."},
    {"beat": "3 pressure", "text": "Guidance alarms scream. Armstrong takes manual control."},
    {"beat": "4 convergence", "text": "Below him: boulders. He flies on, hunting for level ground."},
    {"beat": "5 change", "text": "Contact. Houston, Tranquility Base here. The Eagle has landed."}
  ],
  "facts": [
    {
      "claim": "Apollo 11 landed on the Moon on July 20, 1969.",
      "source": "NASA — Apollo 11",
      "url": "https://www.nasa.gov/mission/apollo-11/",
      "support": "NASA's mission overview gives the landing date and mission context."
    }
  ],
  "originality": {
    "similar_checked": "Apollo 11 countdown shorts and animated landing reconstructions",
    "difference": "Original Archivist framing, vertical Chronarium language, and a pressure-led edit rather than a mission summary."
  }
}
```

## Originality gate

Before voice generation, record:

1. The exact search terms used.
2. At least three comparable results when available.
3. What is borrowed from none of them: title, visual identity, host, script, selected instant, and closing thought.

If the only difference is wording, reject the concept. If search is unavailable, record that limitation and mark the
originality gate `NEEDS_REVIEW` rather than inventing a result.
