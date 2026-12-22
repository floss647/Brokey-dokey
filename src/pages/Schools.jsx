import EnquiryForm from '../components/EnquiryForm.jsx'
import { Card, PageHeader, Section } from '../components/ui.jsx'

const STEPS = [
  ['We send the kit', 'Bags for every pupil, posters, and a letter for parents explaining the data safety.'],
  ['Pupils bring in drawers', 'Run it for two weeks. Every bag is logged against your school.'],
  ['We collect it all', 'One van collection from reception. No postage, no packing.'],
  ['Your school gets paid', 'Your school earns for every bag, and the top school each term wins a bonus.'],
]

export default function Schools() {
  return (
    <>
      <PageHeader eyebrow="School drawer drives" title="Clear the drawers, fund the school">
        Every family has a drawer of dead phones and cables. A two-week drive turns them into money for your school, and
        teaches pupils where e-waste really goes.
      </PageHeader>
      <Section>
        <div className="grid gap-5 sm:grid-cols-2">
          {STEPS.map(([title, text], i) => (
            <Card key={title} className="flex gap-4">
              <span className="font-tech text-3xl font-bold text-pink">{i + 1}</span>
              <div>
                <h2 className="text-xl font-bold">{title}</h2>
                <p className="mt-1 text-slate">{text}</p>
              </div>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate">
          Pupils' families enter the draw too (adults only). Children don't enter the draw.
        </p>
      </Section>
      <Section tone="blush">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold uppercase">Sign up your school</h2>
          <p className="mt-2 mb-6 text-slate">We'll call to agree dates and what your school earns per bag.</p>
          <EnquiryForm
            formName="school-signup"
            submitLabel="Sign up"
            successText="Thanks! We'll call you to plan your drive."
            fields={[
              { name: 'name', label: 'Your name' },
              { name: 'email', label: 'School email', type: 'email' },
              { name: 'school', label: 'School name' },
              { name: 'postcode', label: 'School postcode' },
              { name: 'pupils', label: 'Number of pupils', type: 'number' },
            ]}
          />
        </div>
      </Section>
    </>
  )
}
