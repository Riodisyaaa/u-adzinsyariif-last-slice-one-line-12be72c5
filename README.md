# Last Slice, One Line

[![Bounty](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)
[![Rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/Riodisyaaa/u-adzinsyariif-last-slice-one-line-12be72c5/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5/leaderboard)
[![Reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/Riodisyaaa/u-adzinsyariif-last-slice-one-line-12be72c5/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)

[Last Slice, One Line](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5) — a make.fun bounty: write the funniest single line in the voice of the last slice of pizza left in the box that nobody took.

## The entry

> All night the fridge light came on for the milk, never for me — turns out the last slice doesn't get eaten, it gets tenure.

One voice, one line. The slice spent the night watching the fridge light turn on for everyone else — the milk, the jam, everybody but it — and stops waiting to be eaten: it has outlasted the meal, so it claims tenure over the box instead. Concrete detail (fridge light, milk), surprise twist at the end (tenure, not eaten), punch lands on the last word.

## How it works

`main.ts` (Node 22+, no dependencies) writes the line to `/output/entry.txt` and guards the 1–140 character gate before writing.

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: the same line is written on every run, byte-identical.
