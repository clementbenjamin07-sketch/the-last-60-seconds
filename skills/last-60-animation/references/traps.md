# Last 60 traps

## Story and facts

- **Compressed time presented as exact.** Use `dramatic_reconstruction` and keep the label visible unless the exact
  interval is documented.
- **A countdown with no event.** The timer must sit over visible pressure and decisions, not a slideshow.
- **Too many facts.** One sourced spine is stronger than five rushed claims.
- **Invented thoughts or quotations.** Paraphrase or remove them.
- **Real-person imitation.** Use original silhouettes and archival abstraction.
- **Generic ending.** "This changed history forever" is weak. Name the specific consequence.

## Vertical framing

- **Landscape composition cropped to vertical.** Build for 1080x1920 from the first still.
- **Critical action under UI.** Keep the main action inside x=90..990, y=220..1500.
- **Captions over the subject.** Put captions low and keep the face/instrument above them.
- **Timer changes style between shots.** Use the shared overlay only.
- **Timer discontinuity.** Check every storyboard still and the final video in sequence.
- **Tiny labels.** Test at phone size; simplify rather than shrinking.

## Drawing and motion

- **Dark limbs on dark sets.** Use light limbs, a rim filter, or a brighter costume accent.
- **Floating props.** Add contact shadows and visible supports.
- **Hands obscured by the head.** The rig draws the head last; use an insert arm for face-touching actions.
- **Static shots.** Add dust, ticks, rings, breathing, or a camera push.
- **Random motion.** Use `rnd(seed, i)`; never `Math.random`.
- **Duplicate SVG ids.** Give gradients, masks, filters, and clips unique shot ids.
- **Empty first frame.** Start action at `t + 2` or later, not before the shot exists.

## Sound

- **Impact on the closing line.** Move the hit before the line or lower it.
- **Alarm not in the source.** Do not add one for drama alone.
- **Tick masking speech.** Lower it or narrow its frequency.
- **Music bed too dense.** Cut it before the final beat.
- **Unreported credits.** Check history and the subscription counter before handover.

## Pipeline

- **Animating before the board passes the agent self-check.** Stop and fix stills. External Muse/human review occurs after the current one-shot workflow.
- **Missing `staticFile`.** `plan.py` only adds audio that exists.
- **Cue words with punctuation.** Use the next clean word or an `f:`/`s:` cue.
- **Fonts unavailable offline.** Set a local licensed title font.
- **One giant session.** Start a fresh OpenCode session for each episode.
- **Successful workflow treated as approval.** Muse AI and the human must still inspect artifacts.
