# BrokeyDokey: Drawer Draw

**Don't bin it. Earn from it.**

People empty their whole tech drawer into one free bag. Every item is a ticket in a monthly cash draw, and every device is wiped or shredded with a certificate and video as proof.

## What's here

| Path | What it is |
|---|---|
| `src/pages/` | The website: home, how it works, your data, the draw, AI drawer scanner, bag order, free entry, rules, account preview, partners, buyers, schools, privacy |
| `src/config.js` | **Launch settings**: prize, closing date, tickets per item, free entry, collection areas |
| `netlify/functions/scan-drawer.mjs` | AI drawer scanner (Claude reads a photo and lists each item, value and tickets) |
| `index.html` | Page metadata and the hidden Netlify Forms definitions |
| `docs/` | Business plan, partner pitch pack, promotion plan, operations, legal checklist, launch steps |
| `src/legacy/` | The earlier marketplace prototype, kept for reference |

## Run it locally

```bash
npm install
npm run dev        # site at http://localhost:5173
```

The scanner needs Netlify's function runtime and an API key. To test it locally:

```bash
npm install -g netlify-cli
export ANTHROPIC_API_KEY=...   # or: ant auth login, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
netlify dev
```

## Go live

See `docs/06-launch-and-tech.md`. In short: connect the repo in Netlify, add `ANTHROPIC_API_KEY`, turn on form notifications, point `brokeydokey.com` at Netlify.

**Don't open the draw until a solicitor has signed off the rules.** See `docs/05-legal-checklist.md`.

## Docs

1. [Business plan and money](docs/01-business-plan.md)
2. [Partner pitch pack and emails](docs/02-partner-pitch.md)
3. [Promotion plan: January launch](docs/03-promotion-plan.md)
4. [Operations: bag to second life](docs/04-operations.md)
5. [Legal and compliance checklist](docs/05-legal-checklist.md)
6. [Going live and tech roadmap](docs/06-launch-and-tech.md)
