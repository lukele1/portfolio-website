# lehongphuc.net

Luke Le, RF Technician. Homepage plus field tools for public safety BDA commissioning:

- `700/`, `800/`, `uhf/`, `vhf/`: BDA Setting Gain, step by step per band
- `practice/`: practice sites
- `calc/`: link budget calculator
- `functions/_middleware.js`: redirects the pages.dev address to lehongphuc.net so the email login can't be skipped
- `sw.js` + `offline.js`: saves the tool pages on the device the first time they load online, so everything works with no internet
- `report/`: commissioning report builder (Word file made in the browser, screenshots stay on the device)
- `anritsu/`: Anritsu S412E step by step (sweep, donor, isolation, antenna check, output and noise)
- `bda/`: the older all-in-one worksheet

Plain HTML, no build step. Deployed by Cloudflare Pages from `main`.

The old data analyst portfolio is saved on the `old-analyst-site` branch.
