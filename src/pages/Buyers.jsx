import EnquiryForm from '../components/EnquiryForm.jsx'
import { Card, PageHeader, Section } from '../components/ui.jsx'

const OFFER = [
  ['Sorted and graded', 'Every item is checked and graded: working, faulty, for parts. No mystery boxes.'],
  ['Data already destroyed', 'Devices arrive wiped with a certificate, or with storage removed.'],
  ['Steady supply', 'Subscribe to what you need, like 10 broken Switch Lites a month, and get first pick.'],
  ['Spreadsheet with every lot', 'Model, quantity, grade, fault notes and photos, so you know what you are buying.'],
]

export default function Buyers() {
  return (
    <>
      <PageHeader eyebrow="Fixers and trade buyers" title="Steady stock of broken tech">
        Repair shops, refurbishers, parts sellers and wholesale traders: tell us what you want, and we'll send it as it
        comes in.
      </PageHeader>
      <Section>
        <div className="grid gap-5 sm:grid-cols-2">
          {OFFER.map(([title, text]) => (
            <Card key={title}>
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-2 text-slate">{text}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section tone="blush">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold uppercase">Tell us what you want</h2>
          <p className="mt-2 mb-6 text-slate">We'll match you to stock and send prices before anything ships.</p>
          <EnquiryForm
            formName="buyer-signup"
            submitLabel="Join the buyer list"
            successText="You're on the list. We'll send you lots that match."
            fields={[
              { name: 'name', label: 'Your name' },
              { name: 'email', label: 'Email', type: 'email' },
              { name: 'business', label: 'Business name' },
              { name: 'location', label: 'Town or city' },
              {
                name: 'wants',
                label: 'Main interest',
                options: ['Phones', 'Laptops and Macs', 'Consoles', 'Tablets', 'Mixed lots', 'Parts only', 'Scrap by weight'],
              },
              {
                name: 'volume',
                label: 'Roughly how many items a month?',
                options: ['Under 20', '20 to 100', '100 to 500', '500+'],
              },
              { name: 'notes', label: 'Specific models or grades you want', type: 'textarea', required: false },
            ]}
          />
        </div>
      </Section>
    </>
  )
}
