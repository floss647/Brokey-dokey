import { Button, Card, PageHeader, Section } from '../components/ui.jsx'

const STAGES = [
  {
    title: 'You order a bag',
    text: 'Free, sealed and tamper-proof, with a unique bag number and a prepaid label. Snap your drawer first if you want a ticket estimate.',
  },
  {
    title: 'You fill it',
    text: 'Everything goes in: phones, tablets, laptops, consoles, smartwatches, cameras, cables, chargers, remotes, headphones. Take out SIM and memory cards if you can.',
  },
  {
    title: 'You drop it off, or we collect',
    text: 'Drop it at any parcel locker or post office. In our launch areas a van collects from your door on a set day each week.',
  },
  {
    title: 'We check every item',
    text: 'At our hub we open your bag on camera, log each item against your bag number, and confirm your tickets.',
  },
  {
    title: 'We destroy your data',
    text: 'Every device that can hold data is wiped with certified software, or physically shredded if it can\u2019t be wiped. You get a certificate and a short video for each one.',
  },
  {
    title: 'We find it a second life',
    text: 'Working kit is resold. Broken kit goes to UK repairers and refurbishers. Parts are harvested. Only what\u2019s truly dead is recycled, by licensed recyclers.',
  },
  {
    title: 'You\u2019re in the draw',
    text: 'Your tickets go into that month\u2019s draw. Anything worth real money gets a cash offer instead, if you\u2019d rather.',
  },
]

export default function HowItWorks() {
  return (
    <>
      <PageHeader eyebrow="How it works" title="From your drawer to a second life">
        No listings, no buyers to chat to, no packing eight parcels. One bag does it all.
      </PageHeader>
      <Section>
        <ol className="space-y-5">
          {STAGES.map((stage, i) => (
            <li key={stage.title}>
              <Card className="flex gap-5">
                <span className="font-tech text-4xl font-bold text-pink">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="text-xl font-bold">{stage.title}</h2>
                  <p className="mt-1 text-slate">{stage.text}</p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="blush">
        <h2 className="text-3xl font-bold uppercase">What we can't take</h2>
        <p className="mt-3 max-w-2xl text-slate">
          To keep postage safe and the bags light, please don't send these. Your local tip takes them for free.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            'Anything bigger than a shoebox (TVs, monitors over 24", printers)',
            'Loose batteries that are swollen, leaking or punctured',
            'Fridges, freezers, microwaves and other big appliances',
            'Vapes and e-cigarettes (for now)',
          ].map((item) => (
            <li key={item} className="rounded-lg border-2 border-ink bg-white p-4">✕ {item}</li>
          ))}
        </ul>
        <Button to="/get-a-bag" className="mt-10">Get your free bag</Button>
      </Section>
    </>
  )
}
