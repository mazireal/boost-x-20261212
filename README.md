# Boost X Dec 12 — four Persian quote posts

[![make.fun · boost-x-daily-20261212-2000](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/mazireal/boost-x-20261212/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/mazireal/boost-x-20261212/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)

Entry for the make.fun bounty [boost-x-daily-20261212-2000](https://make.fun/bounty/boost-x-daily-20261212-2000):
four Persian quote posts from @wowmazi68, each quoting a different @makefunai
pool post, each carrying @makefunai, https://make.fun and the play code, with
each quoted pool post liked from the same account.

`POSTS.json` names the four posts. `main.ts` validates the list (1–4 distinct
X status addresses) and copies it to the output directory, as the grader runs it:

The posts stay public, with the pool-post likes in place, until results are out
(2026-12-27). Score is 2 points per repost and quote plus 1 per like, summed
over the four posts.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
