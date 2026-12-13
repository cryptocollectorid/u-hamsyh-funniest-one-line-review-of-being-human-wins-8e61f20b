# Funniest One-Line Review of Being Human Wins

[![make.fun bounty](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/cryptocollectorid/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/leaderboard)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/cryptocollectorid/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)

A program that writes one product review of being human: a single sentence,
at most 25 words, closing with a star rating.

## The review

> Every year my body unlocks a new noise, and customer support just calls it aging — ★★☆☆☆.

16 words (the star rating counts as one word; the em dash is punctuation).
One sentence, one line, rating at the very end.

## Run

Requires Node.js 22+ (standard library only, no dependencies):

```sh
node main.ts
# or
npm start
```

The program validates the line (single line, single sentence, ≤ 25 words,
ends with a five-star rating), prints it to stdout, and writes it followed by
a newline to `/output/entry.txt`, falling back to `./output/entry.txt` when
`/output` is not writable.

## License

MIT
