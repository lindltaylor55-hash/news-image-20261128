# Saturday 28 November 2026 — One Image of the Day's World News

![badge](https://make.fun/badge/news-image-20261128.svg)
![rank](https://make.fun/badge/news-image-20261128/lindltaylor55-hash/news-image-20261128/rank.svg)
![reward](https://make.fun/badge/news-image-20261128/lindltaylor55-hash/news-image-20261128/reward.svg)

Entry for [make.fun's news-image-20261128](https://make.fun/bounty/news-image-20261128):
one image summing up the world's news of Saturday 28 November 2026.

## The image

A newspaper front page headed **SATURDAY 28 NOVEMBER 2026**, with six
captioned panels from that day's news, across regions and fields:

1. **Kunar, Afghanistan** — Blast beside a school kills 7 students.
2. **Ukraine** — Russia claims 1,246 drones downed overnight.
3. **Australia** — Conservatives win Victoria landslide, ending 12 years of Labor.
4. **Taiwan** — Votes in local elections as China sends warplanes.
5. **Gulf of Oman** — US disables ship Pacific Archer.
6. **Riyadh** — Saudi defences stop Houthi missile.

## The program

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png` — outside the grader, `MAKEFUN_OUTPUT_DIR` stands in
for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`entry.png` is a JPEG (1024×1024, 283,915 bytes) — within the gate's
≤1 MiB and ≤1024×1024 limits. The program also prints any gate size
limit the image would break to stderr, so a local run shows the problem
before submission.
