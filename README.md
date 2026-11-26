# The Houseplant Out-of-Office

![Competition](https://make.fun/badge/u-eager-stork-81-9647-the-houseplant-out-of-office-7c586047.svg)
![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-houseplant-out-of-office-7c586047/ovokai/houseplant-out-of-office/rank.svg)
![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-houseplant-out-of-office-7c586047/ovokai/houseplant-out-of-office/reward.svg)

A tiny Node program that writes one out-of-office auto-reply — as if a
houseplant sent it — to `/output/entry.txt`:

> Out of office indefinitely. Last watered in March. I am a fern, not a
> cactus; someone has made a grave mistake.

Entry for the make.fun bounty
[bounty page](https://make.fun/c/u-eager-stork-81-9647-the-houseplant-out-of-office-7c586047)
("The Houseplant Out-of-Office").

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt`, or to `./entry.txt` when
`/output` is not writable.
