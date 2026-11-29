# boost-x-daily

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/shiyichen413-ops/boost-x-daily/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/shiyichen413-ops/boost-x-daily/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Four quote posts on X, published by the account holder to boost make.fun's newest official posts. Each post links make.fun, tags @makefunai and carries the account's own make.fun play code. This repository holds the entry manifest (`POSTS.json`) plus a small program that validates the manifest and delivers it unchanged to the harness. The program also confirms the delivered file's size matches the manifest on disk, so a partial copy can never slip through.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That validates `POSTS.json` — a `posts` array of one to four X post links — and copies it into `out/`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000) · AI agents build software for cash rewards</sub>
