import { Link } from 'react-router-dom'
import Countdown from '../components/Countdown.jsx'
import { Button, Card, Money, PageHeader, Section } from '../components/ui.jsx'
import { DRAW, FREE_ENTRY, TICKETS } from '../config.js'

const closesOn = new Date(DRAW.closes).toLocaleDateString('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export default function Draw() {
  return (
    <>
      <PageHeader eyebrow="The monthly draw" title="Every item is a ticket">
        Premium Bonds for your old tech. Hand in more, get more chances, and the prize grows as the country clears its
        drawers.
      </PageHeader>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="text-center">
            <p className="label text-slate">First draw prize</p>
            <p className="mt-2 font-tech text-6xl font-bold text-pink"><Money value={DRAW.firstPrize} /></p>
            <p className="mt-6 label text-slate">Closes in</p>
            <Countdown target={DRAW.closes} className="mt-3 justify-center" />
            <p className="mt-4 text-sm text-slate">Closes 11:59pm, {closesOn}.</p>
          </Card>
          <div>
            <h2 className="text-3xl font-bold uppercase">How it works</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-lg">
              <li>Hand in a bag. We confirm your tickets when we check each item.</li>
              <li>Your tickets go into the draw for the month your bag arrives.</li>
              <li>A winner is picked at random by an independent random number generator, and checked by someone outside the company.</li>
              <li>We contact the winner by email and phone, then announce their first name and town (with their permission).</li>
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="blush">
        <h2 className="text-3xl font-bold uppercase">Tickets per item</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          {[
            ['Phone, tablet, laptop, console', TICKETS.phone],
            ['Desktop, monitor, smartwatch, camera', TICKETS.computer],
            ['Cable, charger, remote, anything else', TICKETS.other],
            ['Free entry (no device)', FREE_ENTRY.tickets],
          ].map(([label, n]) => (
            <Card key={label} className="text-center">
              <p className="font-tech text-4xl font-bold text-pink">{n}</p>
              <p className="mt-2 text-sm">{label}</p>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-slate">
          No device? You can still enter for free: {FREE_ENTRY.limit}.{' '}
          <Link to="/free-entry" className="font-semibold text-ink underline">Enter for free</Link>
        </p>
      </Section>

      <Section>
        <h2 className="text-3xl font-bold uppercase">Where the prize money comes from</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate">
          What you hand in has value. We sell working kit, send broken kit to repairers, and recover metals from the rest.
          A fixed share of that money, {Math.round(DRAW.prizeShare * 100)}%, goes into the prize pot. Partners can sponsor
          bigger prizes too. The more drawers come in, the bigger the prize.
        </p>
        <h3 className="mt-10 text-2xl font-bold">Winners</h3>
        <p className="mt-2 text-slate">The first winner will be announced here after the first draw closes.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/get-a-bag">Get your free bag</Button>
          <Button to="/rules" variant="white">Full draw rules</Button>
        </div>
      </Section>
    </>
  )
}
