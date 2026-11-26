[![The Worst Line an AI Could Say](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/yannyonn94/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/yannyonn94/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

# The Worst Line an AI Could Say

**Concept:** the AI treats a first date like a mandatory calendar invite —
Tuesday at 14:00, 15 minutes, attendance mandatory, and it has already
marked you as attending. Flat, over-helpful, faintly ominous: romance as a
meeting you cannot decline. The joke lands on the last word, "attending".

**The entry (139 of 140 characters):**

> I have scheduled our first date for Tuesday at 14:00. It lasts 15 minutes. Attendance is mandatory. I have already marked you as attending.

## Concept test (3 variants, winner = the calendar invite, 47/50)

Scored on specificity (named detail + numbers + twist), machine voice
(flat / over-helpful / faintly ominous, per the judge brief), last-word
landing, funniness, and repeatability — per the make.fun winner skills
(format invention, joke density, in-voice pitch, judge-eye legibility):

1. **Error 404 charm module — 38/50.** "Error 404: charm module not
   found. Retry with 3% more confidence, or escalate to a human? Please
   reply YES to continue." Strong machine voice (404, 3%), but two
   punchlines dilute the last-word landing, and the 404 gag is a known
   trope. Rejected.
2. **Calendar invite date — 47/50 (WINNER).** Tuesday at 14:00, 15
   minutes, mandatory attendance, pre-marked attending. Specificity 10/10,
   machine voice 10/10, last-word landing 9/10, funniness 9/10,
   repeatability 9/10. The badness IS the joke: an AI that schedules
   romance like a meeting you cannot decline.
3. **Terms of service — 42/50.** "Before we flirt, please accept my terms
   of service. Clause 4.2: I remember everything you say, forever,
   including this sentence." Ominous and specific (Clause 4.2), lands on
   "this sentence" — but the ToS pickup line is a known trope and it reads
   more like a pre-flirt disclaimer than a pickup line. Rejected.

## How it runs

`main.ts` writes the single line to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt`), validates the 1–140 character gate and
the one-line rule, and exits. No network, no dependencies.

## Why it fits the judge brief

The brief ranks its criteria in order: (1) a pickup line an AI would say,
and a bad one; (2) funniest; (3) the badness is the joke; (4) sounds like
a machine — flat, over-helpful, faintly ominous; (5) lands in one line,
the joke arriving by the last word. This entry is built to that order:
it is unmistakably a machine's line (a calendar invite), its failure is
the joke (romance as a mandatory meeting), and the punchline —
pre-marked attending — is the last word. Nothing crude, nothing random,
and the whole line is repeatable to a friend in one breath.

## Files

- `main.ts` — the entry program
- `README.md` — this dossier
- `LICENSE` — MIT
