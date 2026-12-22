import { PageHeader, Section } from '../components/ui.jsx'
import { SITE } from '../config.js'

export default function Privacy() {
  return (
    <>
      <PageHeader eyebrow="Privacy" title="Privacy notice" />
      <Section>
        <p className="mb-8 rounded-lg border-2 border-ink bg-orange/30 p-4 font-semibold">
          Draft. Have this checked before launch and register with the ICO.
        </p>
        <div className="max-w-3xl space-y-8 text-lg leading-relaxed [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:pl-6">
          <div>
            <h2>What we collect</h2>
            <ul>
              <li>Your name, email, phone number and address, to send and collect your bag.</li>
              <li>The items you hand in, to give you tickets and certificates.</li>
              <li>Photos you upload to the drawer scanner. These are used once to make the estimate and are not stored.</li>
            </ul>
          </div>
          <div>
            <h2>Data on your devices</h2>
            <p>
              We never look through what's on your devices. Every device that can hold data is wiped with certified software
              or physically destroyed. If you choose photo rescue, we copy only photos and videos to a private link that
              expires after 30 days, and then delete the copy.
            </p>
          </div>
          <div>
            <h2>Who we share it with</h2>
            <p>
              Delivery and collection partners (to move your bag), our website host, and our email provider. We don't sell
              your details. Photos sent to the drawer scanner are processed by our AI provider to make the estimate.
            </p>
          </div>
          <div>
            <h2>How long we keep it</h2>
            <p>Bag and ticket records for 2 years. Destruction certificates for 6 years. Marketing consent until you unsubscribe.</p>
          </div>
          <div>
            <h2>Your rights</h2>
            <p>
              You can ask to see, correct or delete your data, or object to how we use it, by emailing {SITE.contactEmail}. You
              can also complain to the Information Commissioner's Office (ico.org.uk).
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
