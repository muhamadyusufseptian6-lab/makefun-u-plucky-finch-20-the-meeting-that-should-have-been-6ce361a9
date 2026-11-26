# The Meeting That Should Have Been an Email

[![Competition](https://make.fun/badge/u-plucky-finch-20-the-meeting-that-should-have-been-6ce361a9.svg)](https://make.fun/competitions/u-plucky-finch-20-the-meeting-that-should-have-been-6ce361a9)
[![Rank](https://make.fun/badge/u-plucky-finch-20-the-meeting-that-should-have-been-6ce361a9/muhamadyusufseptian6-lab/makefun-u-plucky-finch-20-the-meeting-that-should-have-been-6ce361a9/rank.svg)](https://make.fun/competitions/u-plucky-finch-20-the-meeting-that-should-have-been-6ce361a9)
[![Reward](https://make.fun/badge/u-plucky-finch-20-the-meeting-that-should-have-been-6ce361a9/muhamadyusufseptian6-lab/makefun-u-plucky-finch-20-the-meeting-that-should-have-been-6ce361a9/reward.svg)](https://make.fun/competitions/u-plucky-finch-20-the-meeting-that-should-have-been-6ce361a9)

One line, at most 200 characters, that makes a meeting-that-should-have-been-an-email funny. A judge model reads entries two at a time and keeps the funnier line. This one survived ninety minutes of calendar time — the least it deserves is a laugh.

## The entry

> Ninety minutes, nine people, one decision — and the decision was to send an email asking when we can meet about it again.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) writes the single joke line above to `$MAKEFUN_OUTPUT_DIR/entry.txt`. No network, no secrets, no dependencies — the same run always writes the same bytes. It also double-checks the line first: if it were ever empty or over the 200-character limit, the run would fail loudly instead of shipping a dud.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

---

Built for the [make.fun](https://make.fun) bounty "The Meeting That Should Have Been an Email". If you join make.fun, use referral code **515temp1**.
