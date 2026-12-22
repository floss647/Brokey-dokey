# Operations: From Bag to Second Life

## The flow

```
Bag ordered (site form) → bag posted out → user fills and drops off / van collects
→ hub: open on camera → log items to bag number → confirm tickets (email)
→ data devices: certified wipe, or shred storage → certificate + video (email)
→ grade → route: resale / wholesale / parts / recycle
→ income logged → prize pot topped up → monthly draw
```

## 1. Bags

- Tamper-evident mailing bag with a unique bag number (barcode or QR) and a prepaid returns label.
- Insert card: what to send, what not to send, how to take SIMs out, battery safety.
- Order requests arrive as Netlify form submissions (`bag-request`). To start, export them weekly and post bags by hand.

## 2. Getting bags back

| Method | Where | Cost driver |
|---|---|---|
| Drop-off | Anywhere in the UK, at a parcel locker or post office | Per-parcel return label |
| Van round | Launch postcode districts only (`COLLECTION_AREAS` in `src/config.js`) | Driver time, fuel |
| School or office collection | One pickup of many bags | Very cheap per bag |

Set launch areas and days in `src/config.js`, for example `COLLECTION_AREAS = ['BS6', 'BS7']` and `COLLECTION_DAYS = { BS6: 'Thursday' }`.

**Lithium batteries:** carriers restrict damaged or loose lithium batteries. Check your carrier's rules, print them on the insert card, and pull any swollen battery out at the hub into a fire-safe container.

## 3. At the hub

1. **Open on camera.** Fixed camera over the bench. Record the bag number at the start of each clip.
2. **Log every item** against the bag: category, make/model, serial or IMEI if visible, condition. A spreadsheet is fine to start.
3. **Confirm tickets** by email using the rules in `src/config.js` (`TICKETS`).
4. **Cash offers:** for items worth £30+, email the owner an offer. If accepted, pay and remove those tickets.

## 4. Data destruction

| Device state | Method | Proof |
|---|---|---|
| Powers on, can be unlocked or reset | Certified erasure software | Erasure report per device + video clip |
| Dead, locked or damaged | Remove and physically destroy storage (drill or shred) | Photo/video of destruction + log |
| Loose storage (SD cards, USB sticks, hard drives) | Physical destruction | Video + log |

- Use erasure software certified to a recognised standard (ADISA, or NIST 800-88). Get quotes; most charge per erasure.
- **Photo rescue (optional):** only with the owner's passcode. Copy photos and videos only, to a private link that expires after 30 days. Log who did it. Never browse. Consider charging a small fee once volumes grow.
- Activation-locked phones (Find My iPhone, Google FRP) can't be resold whole. Email the owner asking them to remove the lock; if not, route to parts.

## 5. Routing: who you sell to

### Recycling (truly dead kit)

**Nobody is signed up yet.** You need a licensed WEEE treatment facility (an Approved Authorised Treatment Facility, AATF) or a broker that delivers to one.

- Candidate found so far: **Ewastedirect** pays by weight (about £2.20/kg for complete laptops; free collection over 50kg or 20 units). Check its current rates and terms.
- Also search the Environment Agency's public register of AATFs for one near your hub. Ask for:
  - their environmental permit number
  - proof of AATF status
  - a duty-of-care waste transfer note for every collection
  - a certificate of destruction for anything with storage

### Resale, repair and parts

Candidates to call (none agreed yet):

| Company | What they do |
|---|---|
| The iOutlet Business (Plymouth) | Buys graded stock, sells on to repairers and exporters |
| UKgoodbye | Buys wholesale lots in any condition |
| HGC Technologies (Watford) | Buys used laptops, desktops and surplus IT |
| Callisto | Online B2B marketplace for wholesale used electronics |
| Your repair shop lists | Wave 1 and Wave 2 shops in `marketing/outreach/repair-shop-outreach.md` on branch `claude/upbeat-meitner-K653s`. Re-pitch them as buyers (see `02-partner-pitch.md`). |

New buyers can sign up on the site at `/buyers` (`buyer-signup` form).

**Send each buyer a spreadsheet of a sample lot** (model, quantity, grade, fault, locked or not) and ask: price per grade, minimum lot size, and what they'd pay for a monthly supply.

## 6. The draw

1. Close at the time in `DRAW.closes`.
2. Export all confirmed tickets and free entries into one list (one row per ticket).
3. Pick with a verifiable random number generator, with an independent person present. Record it.
4. Contact the winner, check eligibility (18+, UK, not staff), pay within 14 days.
5. Publish first name and town with consent. Keep records for at least 3 months.

## 7. Tools to start with

| Need | Start with | Upgrade to |
|---|---|---|
| Orders and enquiries | Netlify Forms (email notifications) | Database (Supabase) |
| Item log and tickets | Google Sheets | Database + account pages |
| Proof videos | Phone on a stand, shared links | Automated clips per device |
| Emails | Gmail templates | Transactional email (e.g. Resend, Postmark) |
