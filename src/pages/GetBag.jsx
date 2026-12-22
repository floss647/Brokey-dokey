import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { loadScan } from '../lib/scanStore.js'
import { Button, Card, Field, FormStatus, Honeypot, PageHeader, Section, inputClass } from '../components/ui.jsx'
import { COLLECTION_AREAS, COLLECTION_DAYS } from '../config.js'
import { isValidUkPostcode, postcodeDistrict, submitNetlifyForm } from '../lib/forms.js'

export default function GetBag() {
  const scan = useMemo(() => loadScan(), [])
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    postcode: '',
    method: 'locker',
    photoRescue: false,
    adult: false,
    marketing: false,
  })
  const [status, setStatus] = useState('idle')
  const [postcodeError, setPostcodeError] = useState('')

  const district = postcodeDistrict(form.postcode)
  const collectionLive = isValidUkPostcode(form.postcode) && COLLECTION_AREAS.includes(district)
  const collectionDay = COLLECTION_DAYS[district]

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    if (!isValidUkPostcode(form.postcode)) {
      setPostcodeError('Enter a full UK postcode, like BS6 5AB.')
      return
    }
    setPostcodeError('')
    setStatus('sending')
    const method = form.method === 'collection' && !collectionLive ? 'locker' : form.method
    try {
      await submitNetlifyForm('bag-request', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        postcode: form.postcode.toUpperCase(),
        method: `${method}${form.photoRescue ? ' + photo rescue' : ''}`,
        items: scan?.items?.map((i) => `${i.quantity}x ${i.name}`).join('; ') || 'No scan',
        estimate: scan ? `${scan.totals.tickets} tickets, £${scan.totals.value_low_gbp}-£${scan.totals.value_high_gbp}` : '',
        marketing: form.marketing ? 'yes' : 'no',
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <>
        <PageHeader eyebrow="Bag ordered" title="Nice one. Your bag is on its way." />
        <Section>
          <Card className="max-w-2xl">
            <h2 className="text-2xl font-bold">What happens next</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5">
              <li>Your sealed bag arrives in a few days with a prepaid label.</li>
              <li>Fill it with everything. Take SIM and memory cards out if you can.</li>
              <li>
                {form.method === 'collection' && collectionLive
                  ? `Leave it out for collection${collectionDay ? ` on ${collectionDay}` : ''}. We'll text you the day before.`
                  : 'Drop it at any parcel locker or post office. The label is already paid.'}
              </li>
              <li>We email your tickets, and a certificate and video for each data-holding device.</li>
            </ol>
            <p className="mt-6 text-slate">We'll email {form.email} when your bag is on its way.</p>
            <Button to="/draw" variant="ink" className="mt-6">How the draw works</Button>
          </Card>
        </Section>
      </>
    )
  }

  return (
    <>
      <PageHeader eyebrow="Free · Tracked · Tamper-proof" title="Get your free bag">
        Tell us where to send it. It takes two minutes.
      </PageHeader>
      <Section>
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <form name="bag-request" method="POST" onSubmit={handleSubmit} className="space-y-5">
            <Honeypot />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name">
                <input required name="name" autoComplete="name" className={inputClass} value={form.name} onChange={update('name')} />
              </Field>
              <Field label="Email">
                <input required type="email" name="email" autoComplete="email" className={inputClass} value={form.email} onChange={update('email')} />
              </Field>
            </div>
            <Field label="Mobile (optional)" hint="Only for collection reminders.">
              <input type="tel" name="phone" autoComplete="tel" className={inputClass} value={form.phone} onChange={update('phone')} />
            </Field>
            <Field label="Address">
              <input required name="address" autoComplete="street-address" className={inputClass} value={form.address} onChange={update('address')} />
            </Field>
            <Field label="Postcode">
              <input
                required
                name="postcode"
                autoComplete="postal-code"
                className={`${inputClass} uppercase`}
                value={form.postcode}
                onChange={update('postcode')}
                aria-invalid={Boolean(postcodeError)}
              />
              {postcodeError && <span className="mt-1 block text-sm font-semibold text-pink-dark">{postcodeError}</span>}
            </Field>

            <fieldset className="space-y-3">
              <legend className="label mb-1.5 text-ink">How will you hand it in?</legend>
              <label className="flex cursor-pointer gap-3 rounded-lg border-2 border-ink p-4">
                <input type="radio" name="method" value="locker" checked={form.method === 'locker'} onChange={update('method')} />
                <span>
                  <strong>Drop it off</strong>
                  <span className="block text-sm text-slate">Any parcel locker or post office. Prepaid label included.</span>
                </span>
              </label>
              <label className={`flex gap-3 rounded-lg border-2 border-ink p-4 ${collectionLive ? 'cursor-pointer' : 'opacity-60'}`}>
                <input
                  type="radio"
                  name="method"
                  value="collection"
                  disabled={!collectionLive}
                  checked={form.method === 'collection' && collectionLive}
                  onChange={update('method')}
                />
                <span>
                  <strong>Collect from my door</strong>
                  <span className="block text-sm text-slate">
                    {collectionLive
                      ? `We collect in ${district}${collectionDay ? ` every ${collectionDay}` : ''}.`
                      : 'Only in our launch areas for now. Enter your postcode to check.'}
                  </span>
                </span>
              </label>
            </fieldset>

            <label className="flex gap-3 rounded-lg bg-blush p-4">
              <input type="checkbox" checked={form.photoRescue} onChange={update('photoRescue')} />
              <span>
                <strong>Rescue my photos first</strong>
                <span className="block text-sm text-slate">
                  We copy photos off phones we can unlock with the code you give us, send you a private download link, then wipe.
                </span>
              </span>
            </label>

            <label className="flex gap-3">
              <input required type="checkbox" checked={form.adult} onChange={update('adult')} />
              <span className="text-sm">
                I'm 18+, I live in the UK, and I agree to the <Link to="/rules" className="underline">draw rules</Link> and{' '}
                <Link to="/privacy" className="underline">privacy notice</Link>.
              </span>
            </label>
            <label className="flex gap-3">
              <input type="checkbox" checked={form.marketing} onChange={update('marketing')} />
              <span className="text-sm">Email me draw results and new prize pots. Unsubscribe any time.</span>
            </label>

            <FormStatus status={status} />
            <Button type="submit" disabled={status === 'sending'} className="w-full">
              {status === 'sending' ? 'Sending…' : 'Send me my bag'}
            </Button>
          </form>

          <aside className="space-y-6">
            {scan?.contains_electronics ? (
              <Card className="bg-ink text-white">
                <p className="label text-orange">From your scan</p>
                <p className="mt-2 font-tech text-4xl font-bold">{scan.totals.tickets} tickets</p>
                <p className="mt-1 text-white/70">{scan.totals.items} items spotted</p>
                <p className="mt-4 text-sm text-white/70">Confirmed when we check each item.</p>
              </Card>
            ) : (
              <Card>
                <p className="font-display text-lg font-bold">Want to know what it's worth first?</p>
                <p className="mt-2 text-sm text-slate">Snap your drawer and our AI counts your tickets in seconds.</p>
                <Button to="/scan" variant="white" className="mt-4">Scan my drawer</Button>
              </Card>
            )}
            <Card>
              <p className="font-display text-lg font-bold">Before you post it</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate">
                <li>Back up anything you want to keep.</li>
                <li>Sign out of iCloud or Google if you can (Find My blocks reuse).</li>
                <li>Take out SIM and memory cards.</li>
                <li>Swollen or damaged batteries: tape the terminals and tell us.</li>
              </ul>
            </Card>
          </aside>
        </div>
      </Section>
    </>
  )
}
