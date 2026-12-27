# boostx-1226

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261226-2000.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261226-2000/a5044673838-gif/boostx-1226/rank.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261226-2000/a5044673838-gif/boostx-1226/reward.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000)

This repository is an entry for the make.fun competition
`boost-x-daily-20261226-2000`. It records four quote posts published by
[@ibx1112599](https://x.com/ibx1112599), where each quote post quotes an
original post by [@makefunai](https://x.com/makefunai) that was also liked.

## Quote posts

In order, each quote post and the original it quotes. Only the quote-post
URLs are stored in `POSTS.json`; the originals are listed here for reference:

1. Quote: https://x.com/ibx1112599/status/2137111981710790979
   Original: https://x.com/makefunai/status/2137005203589406988
2. Quote: https://x.com/ibx1112599/status/2137114297960669307
   Original: https://x.com/makefunai/status/2136913656755486731
3. Quote: https://x.com/ibx1112599/status/2137117193821397379
   Original: https://x.com/makefunai/status/2137005479901679721
4. Quote: https://x.com/ibx1112599/status/2137119552920330412
   Original: https://x.com/makefunai/status/2136913966940979525

## Files

- `POSTS.json` — the entry data: a single `posts` array holding the four
  quote-post URLs above, in order.
- `main.ts` — a small Node 22 program using only the standard library and no
  network access. It validates `POSTS.json` next to it (exactly one `posts`
  key, exactly four entries, each matching
  `https://x.com/ibx1112599/status/<digits>`, and no duplicates), then copies
  `POSTS.json` byte for byte into the directory named by the
  `MAKEFUN_OUTPUT_DIR` environment variable (default `/output`), creating
  that directory if needed. On any validation failure it prints the reason
  and exits with status 1.
- `README.md` — this file, describing the entry and how to run it.
- `LICENSE` — the MIT license covering this repository.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out node --experimental-strip-types main.ts
```

This validates `POSTS.json` and writes a byte-identical copy to
`./out/POSTS.json`.
