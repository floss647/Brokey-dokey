import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { resizeImage } from '../lib/image.js'
import { saveScan } from '../lib/scanStore.js'
import { Button, Card, Money } from './ui.jsx'

const CONDITION_LABEL = { looks_ok: 'Looks OK', damaged: 'Damaged', unknown: 'Not sure' }

export default function DrawerScanner() {
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const [preview, setPreview] = useState(null)
  const [state, setState] = useState('idle') // idle | scanning | done | error
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  async function handleFile(file) {
    if (!file) return
    setError('')
    setResult(null)
    setState('scanning')
    try {
      const { base64, mediaType, previewUrl } = await resizeImage(file)
      setPreview(previewUrl)
      const res = await fetch('/.netlify/functions/scan-drawer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64, mediaType }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'The scanner is not available right now.')
      setResult(data)
      saveScan(data)
      setState('done')
    } catch (err) {
      setError(err.message || 'Something went wrong.')
      setState('error')
    }
  }

  function reset() {
    setPreview(null)
    setResult(null)
    setState('idle')
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="space-y-6">
      <Card className="text-center">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="sr-only"
          id="drawer-photo"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        {preview ? (
          <img src={preview} alt="Your drawer" className="mx-auto max-h-72 rounded-lg border-2 border-ink object-contain" />
        ) : (
          <div className="mx-auto flex h-48 max-w-md flex-col items-center justify-center rounded-lg border-2 border-dashed border-ink bg-blush">
            <span className="text-5xl" aria-hidden="true">📸</span>
            <p className="mt-3 font-display text-lg font-bold">Snap the whole drawer</p>
            <p className="text-sm text-slate">Tip it out on a table so we can see everything.</p>
          </div>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {state !== 'scanning' && (
            <Button onClick={() => inputRef.current?.click()}>{preview ? 'Try another photo' : 'Take or upload a photo'}</Button>
          )}
          {state === 'scanning' && (
            <p className="font-tech text-lg font-bold text-pink" role="status">
              SCANNING YOUR JUNK… (about 10 seconds)
            </p>
          )}
        </div>
        <p className="mt-4 text-xs text-slate">
          Your photo is only used to estimate this bag. We don't keep it.
        </p>
      </Card>

      {state === 'error' && (
        <Card className="bg-orange/20">
          <p className="font-semibold">{error}</p>
          <p className="mt-2 text-sm">You don't need a scan to take part. Order a bag and we'll count everything when it arrives.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button to="/get-a-bag">Get a free bag anyway</Button>
            <Button variant="white" onClick={reset}>Start again</Button>
          </div>
        </Card>
      )}

      {state === 'done' && result && !result.contains_electronics && (
        <Card>
          <p className="font-semibold">We couldn't spot any electronics in that photo.</p>
          <p className="mt-2 text-sm text-slate">Try again with everything laid out in good light.</p>
        </Card>
      )}

      {state === 'done' && result?.contains_electronics && (
        <ScanResult result={result} onContinue={() => navigate('/get-a-bag')} />
      )}
    </div>
  )
}

function ScanResult({ result, onContinue }) {
  const { items, totals, summary } = result
  const hasCashOffers = items.some((i) => i.cash_offer_possible)
  return (
    <div className="space-y-6">
      <Card className="bg-ink text-white">
        <p className="label text-orange">Your drawer</p>
        <p className="mt-2 text-lg">{summary}</p>
        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          <Stat label="Items" value={totals.items} />
          <Stat label="Draw tickets" value={totals.tickets} highlight />
          <Stat label="Hold your data" value={totals.data_devices} />
        </div>
        <p className="mt-6 text-sm text-white/70">
          Rough trade value: <Money value={totals.value_low_gbp} /> to <Money value={totals.value_high_gbp} />. That value
          is what powers the prize pot and keeps collection free.
        </p>
      </Card>

      <Card>
        <h2 className="text-xl font-bold uppercase">What we spotted</h2>
        <ul className="mt-4 divide-y-2 divide-blush">
          {items.map((item, idx) => (
            <li key={idx} className="flex flex-wrap items-start justify-between gap-3 py-3">
              <div>
                <p className="font-semibold">
                  {item.quantity > 1 && <span className="font-tech">{item.quantity} × </span>}
                  {item.name}
                </p>
                <p className="text-sm text-slate">
                  {item.likely_model !== 'Unknown' && `${item.likely_model} · `}
                  {CONDITION_LABEL[item.condition]}
                  {item.holds_personal_data && ' · Holds personal data'}
                </p>
                {item.cash_offer_possible && (
                  <p className="mt-1 inline-block rounded bg-orange px-2 py-0.5 text-xs font-bold uppercase">
                    Cash offer possible
                  </p>
                )}
              </div>
              <p className="font-tech text-lg font-bold text-pink">{item.tickets} 🎟</p>
            </li>
          ))}
        </ul>
        {hasCashOffers && (
          <p className="mt-4 rounded-lg bg-blush p-3 text-sm">
            Some of this is worth real money. When it arrives we'll offer you cash for those items instead of
            tickets. Your choice.
          </p>
        )}
        {totals.data_devices > 0 && (
          <p className="mt-3 rounded-lg bg-blush p-3 text-sm">
            🔒 {totals.data_devices} {totals.data_devices === 1 ? 'device holds' : 'devices hold'} personal data. Each one
            is wiped to certified standards or shredded, and you get a certificate and a video.
          </p>
        )}
        <Button onClick={onContinue} className="mt-6 w-full">
          Bag it up: get my free bag
        </Button>
        <p className="mt-3 text-center text-xs text-slate">
          This is an estimate from a photo. Tickets are confirmed when we check each item.
        </p>
      </Card>
    </div>
  )
}

function Stat({ label, value, highlight }) {
  return (
    <div className={`rounded-lg border-2 border-white/30 p-3 ${highlight ? 'bg-pink' : ''}`}>
      <div className="font-tech text-3xl font-bold">{value}</div>
      <div className="label mt-1 text-white/80">{label}</div>
    </div>
  )
}
