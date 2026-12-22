import { useState } from 'react'
import { submitNetlifyForm } from '../lib/forms.js'
import { Button, Field, FormStatus, Honeypot, inputClass } from './ui.jsx'

// A simple form whose fields are described as data.
// fields: [{ name, label, type?, options?, required?, hint? }]
// The form name and field names must also exist in the hidden forms in index.html.
export default function EnquiryForm({ formName, fields, submitLabel, successText }) {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map((f) => [f.name, f.options ? f.options[0] : ''])))
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      await submitNetlifyForm(formName, values)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') return <FormStatus status="sent" successText={successText} />

  return (
    <form name={formName} method="POST" onSubmit={handleSubmit} className="space-y-5">
      <Honeypot />
      {fields.map((f) => {
        const common = {
          name: f.name,
          required: f.required !== false,
          className: inputClass,
          value: values[f.name],
          onChange: (e) => setValues((v) => ({ ...v, [f.name]: e.target.value })),
        }
        return (
          <Field key={f.name} label={f.label} hint={f.hint}>
            {f.options ? (
              <select {...common}>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea rows={4} {...common} />
            ) : (
              <input type={f.type || 'text'} {...common} />
            )}
          </Field>
        )
      })}
      <FormStatus status={status} />
      <Button type="submit" disabled={status === 'sending'} className="w-full">
        {status === 'sending' ? 'Sending…' : submitLabel}
      </Button>
    </form>
  )
}
