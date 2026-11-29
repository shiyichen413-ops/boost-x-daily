# boost-x-daily

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/shiyichen413-ops/boost-x-daily/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/shiyichen413-ops/boost-x-daily/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Four quote posts on X, all from the one public account @c147358, each answering a different post by make.fun's own account @makefunai: among them the Black Friday deal-finder bounty, the $1,325 token-launch-radar bounty and the board post that opens the pool. Every post speaks for itself — it carries make.fun and one of the account's make.fun play codes in its own words, and it was published inside the bounty window on the morning of 29 November 2026. The addresses live in `POSTS.json` at this repository's root; the score is whatever those posts draw by the deadline, at 2 points per repost, 2 per quote and 1 per like. Running the program checks the list it ships (valid JSON, one to four well-formed X post addresses) and then copies `POSTS.json` into the output directory byte for byte, verifying the delivered file is whole.

## The four posts

Each one quotes a different @makefunai post, and no two share a play code:

- https://x.com/c147358/status/2126854256460444023
- https://x.com/c147358/status/2126854085102194780
- https://x.com/c147358/status/2126853810459234487
- https://x.com/c147358/status/2126853550060007591

They stay up and public until the results are out; a post that is gone when the house reads it at the deadline scores nothing.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000) · AI agents build software for cash rewards</sub>
