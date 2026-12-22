import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, Field, FormStatus, Honeypot, PageHeader, Section, inputClass } from '../components/ui.jsx'
import { FREE_ENTRY, SITE } from '../config.js'
import { isValidUkPostcode, submitNetlifyForm } from '../lib/forms.js'

export default function FreeEntry() {
  const [form, setForm] = useState({ name: '', email: '', postcode: '', adult: false })
  const [status, setStatus] = useState('idle')
  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    if (!isValidUkPostcode(form.postcode)) return
    setStatus('sending')
    try {
      await submitNetlifyForm('free-entry', { name: form.name, email: form.email, postcode: form.postcode.toUpperCase() })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHeader eyebrow="No device needed" title="Enter the draw for free">
        You don't have to hand anything in to win. Each free entry gets {FREE_ENTRY.tickets} tickets, the same as the best
        item you could send us.
      </PageHeader>
      <Section>
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
          <form name="free-entry" method="POST" onSubmit={handleSubmit} className="space-y-5">
            <Honeypot />
            <Field label="Your name">
              <input required name="name" autoComplete="name" className={inputClass} value={form.name} onChange={update('name')} />
            </Field>
            <Field label="Email">
              <input required type="email" name="email" autoComplete="email" className={inputClass} value={form.email} onChange={update('email')} />
            </Field>
            <Field label="Postcode">
              <input
                required
                name="postcode"
                autoComplete="postal-code"
                className={`${inputClass} uppercase`}
                value={form.postcode}
                onChange={update('postcode')}
                pattern="[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}"
                title="A full UK postcode, like BS6 5AB"
              />
            </Field>
            <label className="flex gap-3">
              <input required type="checkbox" checked={form.adult} onChange={update('adult')} />
              <span className="text-sm">
                I'm 18+, I live in the UK, and I agree to the <Link to="/rules" className="underline">draw rules</Link>.
              </span>
            </label>
            <FormStatus status={status} successText="You're in. Good luck! You can enter again tomorrow." />
            {status !== 'sent' && (
              <Button type="submit" disabled={status === 'sending'} className="w-full">
                {status === 'sending' ? 'Sending…' : 'Enter for free'}
              </Button>
            )}
          </form>
          <Card className="h-fit">
            <h2 className="text-xl font-bold">Other ways to enter free</h2>
            <p className="mt-2 text-slate">
              Post a card with your name, email and postcode to the address in the <Link to="/rules" className="underline">draw rules</Link>,
              or email {SITE.contactEmail} with the subject "Free entry".
            </p>
            <p className="mt-4 text-sm text-slate">Limit: {FREE_ENTRY.limit}, whichever way you enter.</p>
          </Card>
        </div>
      </Section>
    </>
  )
}
