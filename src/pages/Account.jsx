import { Button, Card, PageHeader, Section } from '../components/ui.jsx'

// Preview of the account area. Real accounts need a database and sign-in,
// which is the next phase (see docs/06-launch-and-tech.md).
const EXAMPLE = {
  tickets: 23,
  bags: [{ id: 'BD-000123', received: '12 Jan', items: 9, tickets: 23 }],
  devices: [
    { name: 'iPhone', method: 'Certified erasure' },
    { name: 'Samsung Galaxy', method: 'Shredded' },
    { name: 'MacBook Air', method: 'Certified erasure' },
  ],
}

export default function Account() {
  return (
    <>
      <PageHeader eyebrow="My tickets" title="Your account">
        Sign-in is coming soon. Until then we email your tickets and certificates as soon as your bag is checked.
      </PageHeader>
      <Section tone="blush">
        <p className="mb-6 inline-block rounded-lg border-2 border-ink bg-orange px-3 py-1 font-display font-bold uppercase">
          Example account
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="bg-ink text-white">
            <p className="label text-orange">Tickets this month</p>
            <p className="mt-2 font-tech text-6xl font-bold">{EXAMPLE.tickets}</p>
            <Button to="/get-a-bag" variant="orange" className="mt-6 w-full">Get more tickets</Button>
          </Card>
          <Card className="md:col-span-2">
            <h2 className="text-xl font-bold">Bags</h2>
            <table className="mt-3 w-full text-left">
              <thead className="label text-slate">
                <tr><th className="pb-2">Bag</th><th className="pb-2">Received</th><th className="pb-2">Items</th><th className="pb-2 text-right">Tickets</th></tr>
              </thead>
              <tbody>
                {EXAMPLE.bags.map((b) => (
                  <tr key={b.id} className="border-t-2 border-blush">
                    <td className="py-2 font-tech">{b.id}</td><td>{b.received}</td><td>{b.items}</td>
                    <td className="text-right font-tech font-bold text-pink">{b.tickets}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
        <Card className="mt-6">
          <h2 className="text-xl font-bold">Data destruction records</h2>
          <ul className="mt-3 divide-y-2 divide-blush">
            {EXAMPLE.devices.map((d) => (
              <li key={d.name} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span>{d.name} <span className="text-sm text-slate">· {d.method} ✔</span></span>
                <span className="flex gap-2 text-sm font-semibold text-pink">
                  <span>Certificate</span>
                  <span>Video</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </Section>
    </>
  )
}
