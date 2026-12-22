# Legal and Compliance Checklist

This is a checklist of things to get right, not legal advice. Get a solicitor to review items 1 to 3 before launch.

## 1. The prize draw (most important)

In Great Britain, a draw where people "pay" to enter is a lottery, and only licensed bodies can run lotteries. Handing in a device that has value could count as payment.

The usual way to stay legal is a **free draw** with a genuine free entry route (Gambling Act 2005, Schedule 2). The site is built this way:

- [x] Free entry route online, by email and by post (`/free-entry`, rules section 3)
- [x] Free entries get the same tickets and same chance as other entries (`FREE_ENTRY` in `src/config.js`)
- [x] The free route is mentioned wherever the prize is (site footer, draw page, rules, promotion rules)
- [ ] **Solicitor confirms this structure, the ticket numbers and the rules wording**
- [ ] Set `DRAW.rulesApproved = true` in `src/config.js` once signed off (removes the "Draft" banner)

Alternative if the solicitor prefers: make it a **prize competition** with a genuine skill question instead of a free draw. Ask them which fits better.

Also follow the **CAP Code, section 8 (promotional marketing)**: clear closing date, significant conditions in every ad, prize as described, winners announced.

## 2. Waste law

You will be collecting, carrying and storing other people's electrical waste.

- [ ] **Register as a waste carrier** with the Environment Agency (England), SEPA (Scotland) or Natural Resources Wales. Needed to move waste in your van.
- [ ] **Check the permit or exemption you need for your hub.** Storing, sorting and repairing WEEE needs either an environmental permit or registered exemptions (for example, the T11 exemption covers repairing and refurbishing WEEE in England). Ask the Environment Agency or a waste consultant.
- [ ] **Duty of care:** keep a waste transfer note every time waste leaves your hub, and only hand it to licensed carriers and facilities.
- [ ] **Recycle only through an AATF** (Approved Authorised Treatment Facility) or a broker who uses one.

## 3. Data protection

- [ ] Pay the **ICO data protection fee** and register.
- [ ] Have the privacy notice checked (`/privacy` is a draft).
- [ ] Written procedure for data destruction and photo rescue, with a log of who handled what.
- [ ] Contract with your AI provider and hosting provider covering personal data (the drawer scanner sends photos to Anthropic's API).
- [ ] Decide how long you keep CCTV and proof videos.

## 4. Postage and batteries

- [ ] Check your carrier's rules on lithium batteries inside devices, and on damaged batteries. Put the rules on the bag insert.
- [ ] Fire-safe storage for swollen or damaged batteries at the hub.

## 5. Business basics

- [ ] Company set up (limited company protects you personally).
- [ ] Public liability and product/stock insurance; ask about cover for data breaches.
- [ ] Business bank account; keep the prize pot visible in the accounts.
- [ ] Terms for cash offers (what you'll pay, when, and what happens to rejected items).

## 6. Before you press "go"

- [ ] Rules signed off, `DRAW.rulesApproved = true`
- [ ] Waste carrier registration number in the site footer
- [ ] ICO registration done
- [ ] Real registered address in the rules (replace `[registered address]` in `src/pages/Rules.jsx`)
- [ ] Prize money set aside in the bank
