# boost-x-dec14

[![make.fun · boost-x-daily-20261213-2000](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/gennaixdhy/boost-x-dec14/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/gennaixdhy/boost-x-dec14/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

Four quote posts boosting make.fun on X for the daily edition
`boost-x-daily-20261213-2000` (opened 14 Dec 2026 03:00 WIB,
closes 15 Dec 2026 03:00 WIB), entered by @74gennaixdhy.

Each quote answers a different @makefunai pool post from the
floor post onward, and each answered post carries a like from
the same account. The four addresses sit in `POSTS.json`:
quotes on the Swipefast checkout-speed and five-day-build
posts, plus the WalletFeed token-radar and revenue posts,
all published 14 Dec 2026.

## Running it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates the address list (one account, no repeats,
one to four posts) and writes a stable copy to
`$MAKEFUN_OUTPUT_DIR/posts.json`. Node 22, standard library
only, no network calls.

## License

MIT — see `LICENSE`.
