import DrawerScanner from '../components/DrawerScanner.jsx'
import { PageHeader, Section } from '../components/ui.jsx'

export default function Scan() {
  return (
    <>
      <PageHeader eyebrow="AI drawer scanner" title="What's your drawer worth?">
        Take one photo of your tech drawer. We'll spot each item, count your draw tickets, and flag anything worth a cash
        offer.
      </PageHeader>
      <Section tone="blush">
        <div className="mx-auto max-w-2xl">
          <DrawerScanner />
        </div>
      </Section>
    </>
  )
}
