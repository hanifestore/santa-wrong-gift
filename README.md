# The Or Else Is a Tuba

[![make.fun · u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)
[![rank](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/hanifestore/santa-wrong-gift/rank.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)
[![reward](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/hanifestore/santa-wrong-gift/reward.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)

Entry for the make.fun bounty
[Santa's Funniest Excuse for the Wrong Gift](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)
(slug `u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec`, $2 total,
1 paid place, FREE entry, deadline 26 Dec 2026 15:12 WIB, blind rounds).

## The line

> Ho ho ho, sorry, lad — your letter demanded 'a bike, or else,' so the elves packed the or else. It's a tuba.

108 characters, spoken by Santa himself: the wrong gift is not a mix-up,
it is the child's own threat, delivered exactly as written.

## How it works

`main.ts` (Node, program/v1) writes that single line to `/output/entry.txt`
(with a local `./output` fallback via `MAKEFUN_OUTPUT_DIR`). It builds the
line from four named parts — the apology, the quoted demand, the elves'
literal compliance, the verdict — and self-checks the gate (1–200 chars,
single line, no link, Santa's voice, no wrapping quotes) before writing,
then reads the file back byte-for-byte.

## Design notes

- **Engine — trapped by the letter's own wording** (§1.2): Santa is not
  blaming swapped labels, a broken GPS, or eggnog; the child's ultimatum
  is the mechanism, and the elves obeyed it to the letter.
- **Machine — the quoted phrase** (§1.3): "or else" carries the whole
  joke; delete it and only a generic wrong gift remains.
- **Close — new fact, not echo** (§1.4): the or else turning out to be a
  tuba is revealed last, so the demand re-reads as an order Santa filled.
- **Speed and voice**: the excuse is complete in one breath, opening in
  Santa's own "Ho ho ho, sorry, lad" before the punchline lands.
- **Title** (§1.115): the scene's most specific detail, not the brief —
  the brief title already heads 55 of the 602 field titles.

The lad, his letter, and the tuba are invented fiction — voice, not a
factual claim about any real person.

## Status

Built and verified locally. **Not submitted** — repo, push, bundle, and
submit are handled by the parent agent.
