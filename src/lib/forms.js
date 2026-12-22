// Submit a form to Netlify Forms. Field names must match the hidden copies in index.html.
export async function submitNetlifyForm(formName, fields) {
  const body = new URLSearchParams({ 'form-name': formName, ...fields })
  const res = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })
  if (!res.ok) throw new Error(`Form submit failed (${res.status})`)
}

// "bs6 5ab" -> "BS6", "BS65AB" -> "BS6"
export function postcodeDistrict(postcode) {
  const clean = (postcode || '').toUpperCase().replace(/\s+/g, '')
  if (clean.length < 5) return clean.slice(0, 4)
  return clean.slice(0, clean.length - 3)
}

export function isValidUkPostcode(postcode) {
  return /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test((postcode || '').trim())
}
