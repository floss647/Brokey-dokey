import { Link } from 'react-router-dom'

const BUTTON_STYLES = {
  pink: 'bg-pink text-white hover:bg-pink-dark',
  ink: 'bg-ink text-white hover:bg-plum',
  orange: 'bg-orange text-ink hover:brightness-95',
  white: 'bg-white text-ink hover:bg-blush',
}

const buttonClass = (variant, className) =>
  `inline-flex items-center justify-center gap-2 rounded-lg border-2 border-ink px-5 py-3 font-display font-bold uppercase tracking-wide block-shadow-sm transition active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed ${BUTTON_STYLES[variant]} ${className}`

export function Button({ to, href, variant = 'pink', className = '', children, ...props }) {
  if (to) {
    return (
      <Link to={to} className={buttonClass(variant, className)} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={buttonClass(variant, className)} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={buttonClass(variant, className)} {...props}>
      {children}
    </button>
  )
}

export function Section({ id, tone = 'white', className = '', children }) {
  const tones = {
    white: 'bg-white',
    blush: 'bg-blush',
    pink: 'bg-pink text-white',
    ink: 'bg-ink text-white',
  }
  return (
    <section id={id} className={`${tones[tone]} px-4 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  )
}

export function Card({ className = '', children }) {
  // Only default to white when the caller hasn't picked a background or text colour
  const bg = /\bbg-/.test(className) ? '' : 'bg-white'
  const text = /\btext-(white|ink)\b/.test(className) ? '' : 'text-ink'
  return (
    <div className={`rounded-xl border-2 border-ink p-6 block-shadow ${bg} ${text} ${className}`}>
      {children}
    </div>
  )
}

export function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="bg-pink px-4 py-14 text-white sm:py-16">
      <div className="mx-auto max-w-5xl">
        {eyebrow && <p className="label mb-3 text-white/80">{eyebrow}</p>}
        <h1 className="text-4xl font-bold uppercase sm:text-6xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-white/90">{children}</div>}
      </div>
    </section>
  )
}

export function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="label mb-1.5 block text-ink">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-sm text-slate">{hint}</span>}
    </label>
  )
}

export const inputClass =
  'w-full rounded-lg border-2 border-ink bg-white px-3 py-2.5 text-base text-ink outline-none focus:ring-4 focus:ring-orange/50'

export function FormStatus({ status, successText }) {
  if (status === 'sent') {
    return (
      <p role="status" className="rounded-lg border-2 border-ink bg-circuit/30 p-4 font-medium">
        {successText}
      </p>
    )
  }
  if (status === 'error') {
    return (
      <p role="alert" className="rounded-lg border-2 border-ink bg-orange/30 p-4 font-medium">
        That didn't send. Check your connection and try again.
      </p>
    )
  }
  return null
}

// Hidden field Netlify uses to catch spam bots
export function Honeypot() {
  return (
    <p hidden>
      <label>
        Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
      </label>
    </p>
  )
}

export function Money({ value }) {
  return <span className="font-tech font-bold">£{Number(value).toLocaleString('en-GB')}</span>
}
