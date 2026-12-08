# Fact-check: Apollo 11 v2.5 script — The Last 60 Seconds

**Checked:** 2026-12-08
**Script:** `apollo-11-v2.5-script.md` (160 words, 7 beats) and the `facts` array in `apollo-11-v2.5-episode.json` (8 claims)
**Method:** every claim checked against the actual source text, not summaries. NASA pages read in full; the mission transcript read via the Apollo Lunar Surface Journal (ALSJ) annotated landing transcript and the GOSS NET 1 air-to-ground transcript.
**Scope:** facts only. No tone or listening verdict. No script, episode.json, or audio file was changed.

## Sources used

- NASA, "50 Years Ago: One Small Step, One Giant Leap" — https://www.nasa.gov/feature/50-years-ago-one-small-step-one-giant-leap
- NASA, Apollo 11 mission page — https://www.nasa.gov/mission/apollo-11/
- NASA / ALSJ, "Apollo 11 Lunar Surface Journal: Mission Summary" — https://history.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.summary.html
- ALSJ annotated landing transcript (Eric M. Jones, ©1995) — quoted via the transcript PDF at http://docs.wixstatic.com/ugd/4c0e6f_22386bbb65eb4faf8faeb22e64182e0f.pdf
- GOSS NET 1 air-to-ground transcript, touchdown sequence — quoted via https://ulix.app/ulixcortex/apollo11/analyses/2026-06-11-one-moment-three-records/
- Scientific American, "For Neil Armstrong, the First Moon Walker, It Was All about Landing the Eagle" — https://www.scientificamerican.com/article/neil-armstrong-apollo-11/
- Lunar and Planetary Institute, "Apollo 11 Mission" — https://www.lpi.usra.edu/lunar/missions/apollo/apollo_11/
- Note: the old `nasa.gov/history/alsj/a11/a11trans.html` URL now redirects to a NASA History landing page; the journals themselves live at apollojournals.org. The ALSJ summary above is still NASA-hosted.

## Verdicts at a glance

| # | Claim | Verdict |
|---|-------|---------|
| 1 | Landing date July 20, 1969 | PASS |
| 2 | Alarms 1201/1202, Houston GO, Armstrong manual control | FLAG — alarm order reversed in the script |
| 3 | Boulder-strewn landing area, Armstrong manoeuvred away | PASS |
| 4 | ~100 ft, warning light, 5% fuel, ~90 s hover; 60 s call at ~40 ft, dust obscuring visibility | PASS (with a source-variance note) |
| 5 | "60 seconds" then "30 seconds" before a mandatory abort | PASS for the episode.json fact; FLAG for the script's paraphrase |
| 6 | 17 s thought remaining at landing; ~45 s actually, gauge sloshing | PASS — and correctly NOT spoken in the script |
| 7 | Exact radio call "Houston, Tranquility Base here. The Eagle has landed." | PASS (with a transcript note) |
| 8 | Aldrin called out altitude readings aloud | PASS |
| 9 | "Contact light" as the touchdown signal | PASS |
| 10 | Internal consistency: "sixty seconds" in Beat 1 and again in Beat 4 | FLAG — the fuel clock runs backwards |

No FAILs. Two FLAGs need wording changes (Beats 1 and 4), one minor FLAG is a zero-cost word swap (Beat 3).

---

## 1. Landing date July 20, 1969 — PASS

NASA: "That part was successfully accomplished on July 20, 1969" and "At precisely 3:17:40 PM Houston time on July 20, 1969, Aldrin called out 'Contact light'" — NASA 50-years feature. NASA's mission page likewise heads its story "July 20, 1969: One Giant Leap For Mankind". (Touchdown was July 21 in UTC; "July twentieth" follows Houston time, the standard telling, and matches the script.)

## 2. Alarms 1201/1202, Houston GO, Armstrong manual control — FLAG (order only)

The events are all real; the script's *order* of the two alarm numbers is reversed.

- NASA 50-years feature: "At about 33,000-foot altitude, Armstrong and Aldrin were surprised by the first 1202 program alarm… Duke gave them a GO to proceed… When a second 1202 alarm sounded less than a minute later Duke once again gave the GO… they received the 1201 program alarm. Once again, Duke gave them the GO… Another 1202 flashed at about 1,000 feet altitude."
- The transcript opens the alarm sequence with Armstrong reporting "Program alarm. It's a 1202" (102:38:22).
- Manual control: "At about 5,000 feet… Armstrong took over manual control of Eagle's attitude… At about 600 feet, noticing Eagle's computer was taking them down into a boulder-strewn area near West Crater, Armstrong took over manual control of the descent." The script's sequence — alarms, then manual control, then the boulder field — matches the real order.

**Problem:** the script says "Twelve-oh-one. Twelve-oh-two." The first alarm heard was 1202, not 1201.

**Suggested rewording (same word count, zero cost):** swap the two names — "An alarm sounds. Twelve-oh-two. Twelve-oh-one. Houston says go."

## 3. Boulder-strewn landing area, Armstrong manoeuvred away — PASS

- NASA 50-years feature: "At about 600 feet, noticing Eagle's computer was taking them down into a boulder-strewn area near West Crater, Armstrong took over manual control of the descent. He pitched Eagle to a more vertical orientation… and decided to overfly the rough area and look for smoother terrain to land on."
- LPI: "the computer was guiding the spacecraft towards an unsafe touchdown point in the rugged, boulder-filled ejecta field surrounding West Crater. Armstrong took manual control and flew to a safe landing spot beyond the crater."
- ALSJ summary: the computer "was taking the LM into a field of boulders on the northeast shoulder of a crater the size of a football field… Armstrong took action… switched to manual control, pitched the LM forward, and began to fly it like a helicopter… flew the LM about 1100 feet west beyond the craters and the boulders."

The script's "Below him, a field of boulders. He flies on, looking for level ground." is accurate.

## 4. ~100 ft warning light, 5% fuel, ~90 s hover; 60 s call at ~40 ft, dust — PASS

NASA 50-years feature, verbatim: "At about 100 feet, the fuel quantity warning light came on, indicating only 5% fuel remaining, giving Armstrong about 90 seconds of hover time left. With 60 seconds of fuel remaining, they were down to about 40 feet and the descent engine was kicking up dust from the surface, increasingly obscuring Armstrong's visibility."

**Source-variance note (not a script error):** the ALSJ summary places the 60-second call slightly higher — "As they came down through 75 feet, Duke radioed that they had sixty seconds of fuel left." The transcript itself pins the sequence: Duke's "60 seconds" at 102:45:02, Aldrin's "40 feet, down 2 1/2. Picking up some dust." fifteen seconds later at 102:45:17. So "about 40 feet" at the 60-second call is NASA's own wording in the cited source and is within seconds of the transcript; the script does not state the 40-foot figure aloud (dust is shown, not spoken, in v2.5), so nothing spoken depends on choosing between 40 and 75 feet.

## 5. "60 seconds" then "30 seconds" before a mandatory abort — PASS for the fact, FLAG for the script line

**The episode.json fact is supported.** Scientific American: "Words of warning came from Earth: just 60 seconds of fuel left before he would have to abort the landing… Now another call from Earth: 30 seconds of fuel left before a mandatory abort." ALSJ summary: "If they got too low, Kranz would have to order an abort." The transcript's own annotation explains the calls precisely: "Sixty seconds of fuel left before the 'Bingo' call. A 'Bingo' fuel call meant 'land in 20 seconds or abort.'"

**The script's paraphrase is the problem.** Beat 4 says: "If the fuel runs out, Houston will call abort." Three things are wrong with that sentence:

1. **The trigger was not fuel running out.** The abort had to happen *before* fuel ran out — at the Bingo call, after which about 20 seconds of fuel still remained. If the fuel had actually run out, there would have been nothing left to abort with on descent fuel; the rule was land-or-abort at Bingo.
2. **Houston never said "abort" on the loop during the descent.** Duke's calls were just the numbers — "60 seconds" (102:45:02) and "30 seconds" (102:45:31). The abort was a flight rule, not a spoken order in the moment.
3. **The calls counted down to Bingo, not to empty tanks.** "60 seconds" meant 60 seconds until the Bingo call, not 60 seconds until the tanks were dry.

**Suggested rewording (same word count, 9 words):** replace "If the fuel runs out, Houston will call abort." with "At thirty seconds, the rule is land or abort." This states the actual flight rule, keeps Houston out of a call it never made, and keeps the beat at 35 words. (A Houston-preserving alternative, also 9 words — "At thirty seconds left, Houston will call an abort." — is offered only with the caveat that Houston never uttered the word "abort" during the descent.)

## 6. 17 seconds thought remaining; ~45 seconds actually; sloshing — PASS, and correctly unspoken

LPI, verbatim: "At the time of landing, Mission Control thought that the spacecraft had just 17 seconds of fuel left in the descent stage. However, post mission analysis showed that sloshing in the fuel tank during Armstrong's search for a safe landing site caused the fuel gauge to give an inaccurate reading. Eagle actually had about 45 seconds of fuel left when it touched down."

ALSJ summary corroborates: "Post-mission analysis indicated that they actually had about 45 seconds of fuel left, rather than 20." (The real-time figure is given as ~17 s by LPI and ~20 s by ALSJ/SciAm — both are "about" figures for the same estimate; the episode.json fact follows LPI's 17 s.)

**Confirmed: this figure is NOT spoken in the script.** No "seventeen", "forty-five", or "17/45" appears in any of the 160 words. The episode.json fact itself carries the correct warning: "Do not present the 45-second figure as a call heard at the time." The script complies.

## 7. Exact radio call "Houston, Tranquility Base here. The Eagle has landed." — PASS

- NASA 50-years feature: Armstrong responded with the historic words, "Houston, *Tranquility Base* here. The *Eagle* has landed."
- NASA mission page article: "'Houston, Tranquility Base here, the Eagle has landed.'"
- The raw GOSS NET 1 transcript records it as two separate transmissions five seconds apart — "Houston, Tranquility Base here." (102:45:59) and "THE EAGLE HAS LANDED." (102:46:04), with Armstrong saying "Engine arm is off" in between. The script's joined single-sentence form is NASA's own published rendering, so this is not an error — but the script presents as one continuous call what was, strictly, two calls. No change needed.

## 8. Aldrin called out altitude readings aloud — PASS

ALSJ summary: "Aldrin did virtually all the talking… He read the computer output to Armstrong, giving him their altitude, their rate of descent and their forward speed." The transcript is full of the callouts: "600 feet, down at 19" (102:43:11), "400 feet, down at 9" (102:43:26), "40 feet, down 2 1/2" (102:45:17), "20 feet, down a half" (102:45:25). The script's paraphrase "Aldrin reads the height aloud" quotes no figure and is accurate.

## 9. "Contact light" as the touchdown signal — PASS

- NASA 50-years feature: "Aldrin called out 'Contact light,' indicating that at least one of the three 67-inch probes hanging from the bottom of three of the LM's footpads had made contact with the Moon."
- Transcript: Aldrin, "Contact Light." at 102:45:40, immediately followed by Armstrong's "Shutdown."
- Scientific American: "And then, from Aldrin: 'contact light.' A blue light on the instrument panel signaled that one of three spindly probes at the end of Eagle's landing legs had touched the surface."

The term, the speaker (Aldrin), and its placement immediately before the landing call are all correct. The script's "Contact light." as the opening line of Beat 6 is exactly right.

## 10. Internal consistency: "sixty seconds" in Beat 1 and again in Beat 4 — FLAG

**The problem, stated plainly:** the script uses the figure "sixty seconds" of fuel at two different points in its own timeline.

- Beat 1 (T-60 to T-55, the opening line): "The Eagle is descending toward the Moon, **with sixty seconds of fuel left**."
- Beat 4 (T-34 to T-19): "Ninety seconds of hover. **Then sixty. Then thirty.**"

Read literally, the fuel clock runs **60 → 90 → 60 → 30** inside a single 60-second episode. That is a contradiction: fuel cannot rise from 60 seconds to 90 seconds.

**What the real timeline was:** the powered descent lasted about 12.6 minutes. At pitchover, about 8.5 minutes in, "he had fuel enough for five more minutes of flight" (ALSJ summary). The 60-second call came at 102:45:02, just 38 seconds before touchdown at 102:45:40. So "sixty seconds of fuel left" was true exactly once — in the final minute before touchdown — and the descent did *not* begin with 60 seconds of fuel. Beat 1 and Beat 4 are both describing the same real moment (the 102:45:02 call) at two different points in the episode.

**Is it a factual error, a covered compression, or does it need rewording?** It is all three, in this order:

- *Not a factual error about any single event.* Every individual statement is true at some point in the descent: there was a moment with 60 seconds of fuel, and there was a moment with 90 seconds of hover. Nothing spoken is false on its own.
- *The "DRAMATIC RECONSTRUCTION" label covers the compression, but not this.* The label legitimately covers squeezing a 12-minute descent into a 60-second countdown and reordering beats for drama. It does not cover the fuel figure contradicting itself within the episode — a viewer who knows the story, or any fact-checker, will hear "sixty seconds" twice and notice the clock went backwards.
- *It needs rewording, and the fix is cheap.* Beat 1's hook does not need a fuel number at all — the countdown rail already shows T-60, and Beat 4 is where the fuel countdown properly lives.

**Suggested rewording (same word count, 17 words):** replace "with sixty seconds of fuel left" (6 words) with "with its fuel now nearly gone" (6 words):

> "July twentieth, nineteen sixty-nine. The Eagle is descending toward the Moon, with its fuel now nearly gone."

This keeps the hook, keeps the word count, removes the duplicate "sixty", and is true at every point in the final minute. (An alternative that keeps "sixty seconds" as the countdown rather than the fuel — "Sixty seconds from touchdown" — costs 2 words and is less clean.)

---

## Overall verdict: NOT SAFE TO STORYBOARD AS WRITTEN — but the fix is small

**Two wording changes are needed before a final render or publish, and both ride on a re-record:**

1. **Beat 1** — remove the duplicate "sixty seconds of fuel left" (17 words stay 17 words).
2. **Beat 4** — replace "If the fuel runs out, Houston will call abort." with "At thirty seconds, the rule is land or abort." (9 words stay 9 words; beat stays 35 words; script stays 160 words).
3. **Beat 3 (free fix, same take)** — swap "Twelve-oh-one. Twelve-oh-two." to "Twelve-oh-two. Twelve-oh-one." (0 words changed).

Everything else in the script is verified against the sources: the date, the alarms and the GO calls, the boulder field and manual takeover, the 100-foot / 5% / 90-second figures, the 60-then-30 calls, the 17/45-second post-mission figures (correctly left unspoken), the exact landing call, Aldrin's altitude callouts, and "Contact light" all check out.

**Practical note:** any wording change means a new voice take, and storyboarding is timed to words.json, so the re-record has to come first. That cost is already likely: the v2.5 am_michael take came in 0.22 s over target with a zero-duration word to fix, so a further voice pass was already on the table. Fold the three wording fixes above into that next pass (a v2.6) rather than treating them as a separate re-record, then storyboard on the passing take.
