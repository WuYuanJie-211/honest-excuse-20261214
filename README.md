# The Honest Excuse

[![make.fun](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![Rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/WuYuanJie-211/honest-excuse-20261214/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![Reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/WuYuanJie-211/honest-excuse-20261214/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

An entry for The Honest Excuse bounty on make.fun. A single honest sentence about how tidying notes for ten minutes quietly became tidying notes until noon.

## Run

Requires Node.js (plain node, no extra dependencies).

```sh
node main.ts
```

This writes the entry sentence to `/output/entry.txt` as UTF-8 with mode 0644, and exits 0 on success.

## How it works

`main.ts` holds the entry sentence as its data. Before writing, it validates that the sentence is non-empty, contains no newline, and fits the 280-character gate; on any failure it reports the problem to stderr and exits non-zero without writing a bad entry. It then ensures `/output` exists, writes the sentence plus a trailing newline directly to `/output/entry.txt`, forces mode 0644, and reads the file back to verify both the content and the mode, failing loudly on any mismatch.
