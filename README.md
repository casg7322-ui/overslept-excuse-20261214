# Greg in Room 712 Got My Wake-Up Call

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/casg7322-ui/overslept-excuse-20261214/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/casg7322-ui/overslept-excuse-20261214/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

An entry for the make.fun bounty
[The Funniest Excuse You Overslept With](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7):
the funniest one-line excuse for oversleeping, 120 characters at most.

## The line

> My 7 a.m. hotel wake-up call went to room 712; I'm in 721. Greg is awake, furious, and charging pancakes to 721.

112 characters. No alarm, no snooze button, no dream-me: the wake-up call
simply went to the wrong room, so the sleeper is blameless, a named stranger
is awake and furious, and the damage keeps escalating — Greg's pancakes are
being charged to room 721.

## How to run

Requires Node.js (no dependencies). The program writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`) and
nowhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Before writing, `main.ts` validates the line in code: 1–120 characters,
single line, no padding, plain ASCII, exactly two sentences, every comic
beat present and in order (missed call → wrong room → my room → Greg awake
→ furious → pancakes charged to 721), and the room-number callback intact.

## Referral

New to make.fun? Join with my referral link: https://make.fun/r/e0ar5hn0

## License

MIT — see [LICENSE](LICENSE).

Entry verified locally from a foreign working directory; output is deterministic across runs and written only inside the harness output folder.
