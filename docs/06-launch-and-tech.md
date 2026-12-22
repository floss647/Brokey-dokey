# Going Live and the Tech Roadmap

## Put the site online (Netlify)

1. In Netlify: **Add new project → Import from Git → GitHub → floss647/Brokey-dokey**. Pick this branch, or `main` once merged.
   Build settings come from `netlify.toml` (build `npm run build`, publish `dist`, functions `netlify/functions`).
2. **Environment variable:** Site configuration → Environment variables → add `ANTHROPIC_API_KEY`. This switches the drawer scanner on. Without it, the scanner politely says it's off and people can still order bags.
3. **Forms:** Site configuration → Forms → enable form detection, then add an email notification for each form (`bag-request`, `free-entry`, `partner-enquiry`, `buyer-signup`, `school-signup`).
4. **Domain:** Domain management → add `brokeydokey.com`. At your domain registrar, point the DNS to Netlify (Netlify shows the exact records). If the domain has expired, renew it first.
5. Deploy, then test every form and the scanner on your phone.

## Settings to change before launch

All in `src/config.js`:

| Setting | What it does |
|---|---|
| `SITE.contactEmail` | Shown in the footer, rules and free entry page |
| `DRAW.firstPrize` | Prize shown everywhere |
| `DRAW.closes` | Closing date and countdown |
| `DRAW.rulesApproved` | Set `true` after solicitor sign-off to remove the Draft banner |
| `TICKETS` | Tickets per item type |
| `FREE_ENTRY` | Tickets per free entry and the limit |
| `COLLECTION_AREAS`, `COLLECTION_DAYS` | Which postcodes get van collection, and which day |

Also replace `[registered address]` in `src/pages/Rules.jsx`.

## How the drawer scanner works

- The photo is shrunk in the browser (max 1600px) and sent to `netlify/functions/scan-drawer.mjs`.
- The function asks Claude (`claude-opus-5-6`, low effort) to list each item as structured JSON, then adds up tickets using `TICKETS` from `src/config.js` and flags anything worth £30+ for a cash offer.
- Photos aren't stored.
- Cost: roughly a few pence per scan. Watch usage in the Anthropic Console in the first weeks.
- Claude Opus 5.6 requires 30-day data retention on the API account.
- **Timeout:** Netlify functions time out after about 10 seconds on the standard setting. If scans time out, raise the function timeout in Netlify (paid plans allow longer) or tell me and I'll switch it to a background job.

## Roadmap

| Phase | What | Why |
|---|---|---|
| Now (built) | Marketing site, AI scanner, bag orders, free entry, partner/buyer/school forms, rules, privacy | Launch the pilot with no database |
| Next | Database (Supabase): bags, items, tickets, certificates | Stop managing tickets in a spreadsheet |
| Next | Sign-in and real account page (`/account` is a preview today) | Users see tickets, certificates and videos |
| Next | Hub app: scan bag barcode, log items, attach erasure reports and clips | Faster processing, automatic proof emails |
| Later | Live prize pot meter driven by real income | The flywheel, visible |
| Later | Buyer portal with graded lots and subscriptions | Sell stock faster at better prices |
| Later | Partner co-branding (sponsor logo on draw pages) | Once a sponsor signs |

## Old marketplace

The earlier marketplace prototype is kept in `src/legacy/MarketplaceApp.jsx` for reference. It isn't part of the new site.
