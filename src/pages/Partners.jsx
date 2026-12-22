import EnquiryForm from '../components/EnquiryForm.jsx'
import { Card, PageHeader, Section } from '../components/ui.jsx'

const PARTNERS = [
  {
    who: 'Retailers and mobile networks',
    give: 'Sponsor the monthly jackpot, or fund vouchers as prizes.',
    get: 'Customers through your doors, a reuse story backed by real numbers, and co-branded campaigns.',
  },
  {
    who: 'Parcel and locker networks',
    give: 'Free drop-off for BrokeyDokey bags across the UK.',
    get: 'Steady parcel volume and a feel-good reason to visit your lockers.',
  },
  {
    who: 'Data-erasure specialists',
    give: 'Certified wiping and the certificates our users trust.',
    get: 'A consumer-facing showcase for your technology.',
  },
  {
    who: 'Councils',
    give: 'Local reach: newsletters, bin-day leaflets, recycling centres.',
    get: 'Less electrical waste in household bins, and reuse figures for your recycling targets.',
  },
  {
    who: 'Employers',
    give: 'An office clear-out day for staff and old company kit.',
    get: 'Certified data destruction for retired IT and a staff benefit people actually use.',
  },
]

export default function Partners() {
  return (
    <>
      <PageHeader eyebrow="Partners and sponsors" title="Help the UK empty its drawers">
        UK homes hold around 880 million unused electrical items. We make handing them in simple, safe and worth doing.
        Partners make it bigger.
      </PageHeader>
      <Section>
        <div className="space-y-5">
          {PARTNERS.map((p) => (
            <Card key={p.who} className="grid gap-4 md:grid-cols-[1fr_1.2fr_1.2fr]">
              <h2 className="text-xl font-bold">{p.who}</h2>
              <p><span className="label block text-pink">You give</span>{p.give}</p>
              <p><span className="label block text-pink">You get</span>{p.get}</p>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate">
          Source for the 880 million figure: Material Focus research on UK household electricals (2024).
        </p>
      </Section>
      <Section tone="blush">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold uppercase">Talk to us</h2>
          <p className="mt-2 mb-6 text-slate">Tell us who you are and what you have in mind. We reply within two working days.</p>
          <EnquiryForm
            formName="partner-enquiry"
            submitLabel="Send enquiry"
            successText="Thanks. We'll be in touch within two working days."
            fields={[
              { name: 'name', label: 'Your name' },
              { name: 'email', label: 'Work email', type: 'email' },
              { name: 'organisation', label: 'Organisation' },
              {
                name: 'type',
                label: 'You are a…',
                options: ['Retailer or network', 'Parcel or logistics', 'Data erasure', 'Council', 'Employer', 'Other'],
              },
              { name: 'message', label: 'What would you like to do?', type: 'textarea' },
            ]}
          />
        </div>
      </Section>
    </>
  )
}
