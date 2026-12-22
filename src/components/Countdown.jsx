import { useEffect, useState } from 'react'

function timeLeft(target) {
  const ms = Math.max(0, new Date(target).getTime() - Date.now())
  return {
    done: ms === 0,
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / 60_000) % 60),
  }
}

export default function Countdown({ target, className = '' }) {
  const [left, setLeft] = useState(() => timeLeft(target))

  useEffect(() => {
    const id = setInterval(() => setLeft(timeLeft(target)), 30_000)
    return () => clearInterval(id)
  }, [target])

  if (left.done) return <p className={`font-tech font-bold ${className}`}>Draw closed. Next one opening soon.</p>

  const units = [
    ['days', left.days],
    ['hrs', left.hours],
    ['mins', left.minutes],
  ]
  return (
    <div className={`flex gap-3 ${className}`} aria-label={`${left.days} days, ${left.hours} hours, ${left.minutes} minutes left`}>
      {units.map(([label, value]) => (
        <div key={label} className="min-w-16 rounded-lg border-2 border-ink bg-white px-3 py-2 text-center text-ink">
          <div className="font-tech text-3xl font-bold leading-none">{String(value).padStart(2, '0')}</div>
          <div className="label mt-1 text-slate">{label}</div>
        </div>
      ))}
    </div>
  )
}
