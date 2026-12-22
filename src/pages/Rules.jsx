import { Link } from 'react-router-dom'
import { PageHeader, Section } from '../components/ui.jsx'
import { DRAW, FREE_ENTRY, SITE, TICKETS } from '../config.js'

const closes = new Date(DRAW.closes).toLocaleString('en-GB', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/London' })

export default function Rules() {
  return (
    <>
      <PageHeader eyebrow="Terms" title="Draw rules" />
      <Section>
        {!DRAW.rulesApproved && (
          <p className="mb-8 rounded-lg border-2 border-ink bg-orange/30 p-4 font-semibold">
            Draft. These rules must be checked by a gambling-law solicitor before the draw opens.
          </p>
        )}
        <div className="max-w-3xl space-y-8 text-lg leading-relaxed [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:pl-6">
          <div>
            <h2>1. Who runs it</h2>
            <p>The draw is run by BrokeyDokey ("we"). Contact: {SITE.contactEmail}. Postal address: [registered address].</p>
          </div>
          <div>
            <h2>2. Who can enter</h2>
            <p>UK residents aged 18 or over. Our staff, their households and our contractors can't enter.</p>
          </div>
          <div>
            <h2>3. No purchase or device necessary</h2>
            <p>
              You don't have to hand anything in to enter. Each free entry receives {FREE_ENTRY.tickets} tickets, the same
              as the highest number a single item can earn. Limit: {FREE_ENTRY.limit}, whichever route you use. Free
              entries are entered in exactly the same draw, with exactly the same chance per ticket, as every other entry.
            </p>
            <p className="mt-2">Free entry routes:</p>
            <ol>
              <li>Online at <Link to="/free-entry" className="underline">brokeydokey.com/free-entry</Link>.</li>
              <li>By email to {SITE.contactEmail} with the subject "Free entry", your name and postcode.</li>
              <li>By post to the address in rule 1, with your name, email and postcode.</li>
            </ol>
          </div>
          <div>
            <h2>4. Tickets for items</h2>
            <p>
              Tickets are given for items received and checked at our hub: {TICKETS.phone} for each phone, tablet, laptop
              or games console; {TICKETS.computer} for each desktop computer, monitor, smartwatch or camera; {TICKETS.other}{' '}
              for any other electrical item. Tickets are confirmed by email. Estimates shown before we receive a bag are
              not tickets. If you accept a cash offer for an item, that item earns no tickets.
            </p>
          </div>
          <div>
            <h2>5. Dates</h2>
            <p>
              The first draw closes at {closes} (UK time). Bags must reach our hub, and free entries must be received, by
              then. Later bags go into the next month's draw.
            </p>
          </div>
          <div>
            <h2>6. The prize</h2>
            <p>
              The first prize is £{DRAW.firstPrize.toLocaleString('en-GB')} cash, paid by bank transfer within 14 days of
              the winner's details being confirmed. The prize for each later draw is published before that draw opens.
              There is no cash alternative to non-cash prizes donated by sponsors.
            </p>
          </div>
          <div>
            <h2>7. Picking the winner</h2>
            <p>
              Within 7 days of the closing date, one ticket is picked at random using a verifiable random number generator,
              with an independent person present. We contact the winner by email and phone. If we can't reach them within
              14 days, or they aren't eligible, we pick again.
            </p>
          </div>
          <div>
            <h2>8. Publicity and winners list</h2>
            <p>
              We publish the winner's first name and town, with their consent. Anyone can request the winner's name and
              county by emailing us within 3 months of the draw.
            </p>
          </div>
          <div>
            <h2>9. Your data</h2>
            <p>We use your details to run the draw and process your bag, as set out in our <Link to="/privacy" className="underline">privacy notice</Link>.</p>
          </div>
          <div>
            <h2>10. General</h2>
            <p>
              We may cancel or change the draw if something outside our control makes it impossible to run fairly. We can
              disqualify fraudulent or automated entries. These rules are governed by the law of England and Wales.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
