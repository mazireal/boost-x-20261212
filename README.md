# Boost X Dec 12 — four Persian quote posts

[![make.fun bounty](https://img.shields.io/badge/make.fun-boost--x--daily--20261212-blue)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![posts](https://img.shields.io/badge/X_posts-4-black)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![license](https://img.shields.io/badge/license-MIT-green)](https://make.fun/bounty/boost-x-daily-20261212-2000)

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
