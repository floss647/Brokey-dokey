import { Link } from 'react-router-dom'
import Countdown from '../components/Countdown.jsx'
import { Button, Card, Money, Section } from '../components/ui.jsx'
import { DRAW, TICKETS } from '../config.js'

const STEPS = [
  {
    icon: '🛍️',
    title: 'Get a free bag',
    text: 'Order one online. It comes sealed, tracked and tamper-proof.',
  },
  {
    icon: '📦',
    title: 'Fill it and drop it',
    text: 'Phones, laptops, cables, remotes: everything. Drop it at a parcel locker or post office, or we collect on your street.',
  },
  {
    icon: '🎟️',
    title: 'Get tickets and proof',
    text: 'Every item is a ticket in the monthly cash draw. Every device is wiped or shredded, and you get the video.',
  },
]

const TICKET_ROWS = [
  ['Phones, tablets, laptops, consoles', TICKETS.phone],
  ['Desktops, monitors, smartwatches, cameras', TICKETS.computer],
  ['Cables, chargers, remotes, headphones, anything else', TICKETS.other],
]

const FAQ = [
  {
    q: 'Is it really free?',
    a: 'Yes. The bag, the postage and the data destruction are free. We pay for it by reusing, repairing and recycling what you send.',
  },
  {
    q: 'What if my phone still has photos on it?',
    a: 'Get them off first if you can. If you can\u2019t, tick photo rescue when you order and we\u2019ll copy them to a link only you can open before we wipe the phone.',
  },
  {
    q: 'What happens to my stuff?',
    a: 'Working kit is reused. Broken kit goes to UK repairers and refurbishers. Truly dead kit is recycled by licensed recyclers so the metals are recovered.',
  },
  {
    q: 'Do I have to hand something in to enter the draw?',
    a: 'No. There\u2019s a free entry route for anyone 18+ in the UK.',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-pink px-4 pb-16 pt-12 text-white sm:pb-24 sm:pt-16">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="label text-white/80">The UK's drawer clear-out</p>
            <h1 className="mt-3 text-5xl font-bold uppercase sm:text-7xl">
              Your tech drawer could win you <span className="text-orange">£{DRAW.firstPrize.toLocaleString('en-GB')}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/90">
              Bag up your old phones, laptops and cables. We destroy your data and show you the proof, and every item is a
              ticket in our monthly cash draw.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/get-a-bag" variant="orange">Get your free bag</Button>
              <Button to="/scan" variant="white">Scan my drawer</Button>
            </div>
          </div>
          <Card className="text-center">
            <p className="label text-slate">First draw closes in</p>
            <Countdown target={DRAW.closes} className="mt-3 justify-center" />
            <p className="mt-6 font-display text-lg font-bold uppercase">Prize</p>
            <p className="font-tech text-5xl font-bold text-pink">
              <Money value={DRAW.firstPrize} />
            </p>
            <p className="mt-4 text-sm text-slate">
              The pot grows as more drawers come in. <Link to="/draw" className="underline">How the draw works</Link>
            </p>
          </Card>
        </div>
      </section>

      {/* Steps */}
      <Section>
        <h2 className="text-3xl font-bold uppercase sm:text-4xl">Three steps. No listings. No haggling.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Card key={step.title}>
              <div className="flex items-center gap-3">
                <span className="text-4xl" aria-hidden="true">{step.icon}</span>
                <span className="font-tech text-2xl font-bold text-pink">0{i + 1}</span>
              </div>
              <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-slate">{step.text}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10">
          <Button to="/how-it-works" variant="white">See the full process</Button>
        </div>
      </Section>

      {/* Data */}
      <Section tone="ink">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="label text-orange">The bit nobody else does</p>
            <h2 className="mt-3 text-4xl font-bold uppercase">Watch your data die</h2>
            <p className="mt-5 text-lg text-white/80">
              Most people keep old phones because they're scared of what's on them. So we don't just promise to wipe them.
              We show you.
            </p>
            <ul className="mt-6 space-y-3">
              <li>🔒 <strong>Sealed bag</strong> tracked from your door to our hub</li>
              <li>📸 <strong>Photo rescue</strong> option before anything is wiped</li>
              <li>🧽 <strong>Certified wipe</strong> or <strong>physical shred</strong> for every device</li>
              <li>🎬 <strong>A video and certificate</strong> for each device, sent to you</li>
            </ul>
            <Button to="/your-data" variant="orange" className="mt-8">How we handle your data</Button>
          </div>
          <Card className="text-center">
            <div className="flex aspect-video items-center justify-center rounded-lg bg-ink text-white">
              <div>
                <p className="text-5xl" aria-hidden="true">🎬</p>
                <p className="label mt-3 text-orange">Your proof video</p>
                <p className="mt-1 text-sm text-white/70">Device ID · Date · Wiped ✔ or Shredded ✔</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate">Every data-holding device gets its own record, linked to your bag.</p>
          </Card>
        </div>
      </Section>

      {/* Tickets */}
      <Section tone="blush">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold uppercase">Everything counts</h2>
            <p className="mt-4 text-lg text-slate">
              Don't sort it, just empty the drawer. Every item earns tickets, and better kit earns more.
            </p>
            <p className="mt-4 text-lg text-slate">
              Got something worth real money? We'll <strong className="text-ink">offer you cash for it instead</strong>.
              Your choice.
            </p>
          </div>
          <Card>
            <table className="w-full text-left">
              <thead>
                <tr className="label text-slate">
                  <th className="pb-3 font-semibold">Item</th>
                  <th className="pb-3 text-right font-semibold">Tickets</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-blush">
                {TICKET_ROWS.map(([item, tickets]) => (
                  <tr key={item}>
                    <td className="py-3 pr-3">{item}</td>
                    <td className="py-3 text-right font-tech text-2xl font-bold text-pink">{tickets}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </Section>

      {/* Where it goes */}
      <Section>
        <h2 className="text-3xl font-bold uppercase sm:text-4xl">Reused first. Recycled last.</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate">
          Shredding a phone that could be fixed wastes it. We check every item and send it to whoever can give it the
          longest second life.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-4">
          {[
            ['♻️', 'Reuse', 'Working kit, wiped and resold'],
            ['🔧', 'Repair', 'Broken kit to UK fixers'],
            ['🧩', 'Parts', 'Screens, boards and batteries saved'],
            ['⚙️', 'Recycle', 'Dead kit to licensed recyclers'],
          ].map(([icon, title, text]) => (
            <Card key={title} className="text-center">
              <p className="text-3xl" aria-hidden="true">{icon}</p>
              <p className="mt-2 font-display text-lg font-bold uppercase">{title}</p>
              <p className="mt-1 text-sm text-slate">{text}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Schools and partners */}
      <Section tone="blush">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <p className="label text-pink">Schools</p>
            <h3 className="mt-2 text-2xl font-bold">Run a drawer drive, raise money</h3>
            <p className="mt-2 text-slate">Pupils bring in their household's old tech. Your school earns for every bag.</p>
            <Button to="/schools" variant="ink" className="mt-5">Sign up your school</Button>
          </Card>
          <Card>
            <p className="label text-pink">Businesses</p>
            <h3 className="mt-2 text-2xl font-bold">Sponsor the prize, stock up, or partner</h3>
            <p className="mt-2 text-slate">Retailers, networks, repairers and councils: there's a way to work with us.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button to="/partners" variant="ink">Partner with us</Button>
              <Button to="/buyers" variant="white">Buy stock</Button>
            </div>
          </Card>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <h2 className="text-3xl font-bold uppercase sm:text-4xl">Quick questions</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map((item) => (
            <details key={item.q} className="group rounded-xl border-2 border-ink bg-white p-5 block-shadow-sm">
              <summary className="cursor-pointer list-none font-display text-lg font-bold">
                <span className="mr-2 inline-block text-pink transition group-open:rotate-45">+</span>
                {item.q}
              </summary>
              <p className="mt-3 text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section tone="pink" className="text-center">
        <h2 className="text-4xl font-bold uppercase sm:text-5xl">Don't bin it. <span className="text-orange">Earn</span> from it.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">It takes two minutes to order a bag.</p>
        <Button to="/get-a-bag" variant="orange" className="mt-8">Get your free bag</Button>
      </Section>
    </>
  )
}
