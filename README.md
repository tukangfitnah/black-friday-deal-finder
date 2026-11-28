# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/tukangfitnah/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/tukangfitnah/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Deal Scout is a Black Friday deal finder: 51 real Black Friday and Cyber Monday deals, each checked on 28 Nov 2026 at its store or in a dated deals source that names the store, with the sale price, the usual price, the discount, a link to the store, the check time and the source — plus an honest verdict on whether it is really a deal (new low, strong, good or fair, with the evidence).

Search by product, store or category, and filter by category, store, minimum discount and verdict. Sort by best deal, biggest % off, biggest $ saved, or price. The same product at other stores is listed on its card where a dated source confirmed the price.

## Run it

```sh
# Play with it: serve app/ with any static server, then open index.html
python3 -m http.server 8080 --directory app
# Hand it in (writes app/, screenshots/ and dossier.json to out/):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are renders of the site's own code: `1-deals` (the full board), `2-filtered` (TVs at 40% off or more), `3-phone` (the phone layout), `4-search` (a search for "dyson").

## License

MIT. See [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/bounty/black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
