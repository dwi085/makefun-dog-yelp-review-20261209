# A Dog's One-Line Yelp Review

[![make.fun](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/dwi085/makefun-dog-yelp-review-20261209/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/dwi085/makefun-dog-yelp-review-20261209/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

A make.fun entry for [A Dog's One-Line Yelp Review](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9): one Yelp review written by a dog, one line, with a star rating that is part of the joke.

## The entry

> The vet poked me, weighed me, and called me 'a chunky boy' in front of everyone. ★☆☆☆☆ — going back tomorrow, they give cheese.

127 characters, one line. The vet is the everyday subject; the verdict runs on dog logic (cheese beats dignity); the one-star rating is the joke — he is going back anyway.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the review deterministically to `/output/entry.txt`. Every run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
