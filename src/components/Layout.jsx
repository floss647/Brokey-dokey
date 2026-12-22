import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { SITE } from '../config.js'
import { Button } from './ui.jsx'
import ScrollToTop from './ScrollToTop.jsx'

const NAV = [
  { to: '/how-it-works', label: 'How it works' },
  { to: '/your-data', label: 'Your data' },
  { to: '/draw', label: 'The draw' },
  { to: '/scan', label: 'Scan my drawer' },
]

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`font-display text-2xl font-bold tracking-tight ${className}`}>
      Brokey<span className="text-orange">Dokey</span>
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b-2 border-ink bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Logo className="text-ink" />
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `font-display font-semibold hover:text-pink ${isActive ? 'text-pink' : 'text-ink'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Button to="/get-a-bag" className="px-4 py-2 text-sm">
            Free bag
          </Button>
        </nav>
        <button
          className="rounded-lg border-2 border-ink px-3 py-1.5 font-display font-bold md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t-2 border-ink bg-white px-4 py-4 md:hidden" aria-label="Main">
          <ul className="space-y-3">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={() => setOpen(false)} className="font-display text-lg font-semibold">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Button to="/get-a-bag" onClick={() => setOpen(false)} className="w-full">
                Get your free bag
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink px-4 py-12 text-white">
      <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-white/70">{SITE.tagline}</p>
          <p className="mt-3 text-sm text-white/60">
            Your old tech, reused, repaired or recycled properly. Your data, destroyed with proof.
          </p>
        </div>
        <div>
          <p className="label mb-3 text-orange">Hand it in</p>
          <ul className="space-y-2 text-white/80">
            <li><Link to="/get-a-bag" className="hover:text-white">Get a free bag</Link></li>
            <li><Link to="/scan" className="hover:text-white">Scan my drawer</Link></li>
            <li><Link to="/draw" className="hover:text-white">The monthly draw</Link></li>
            <li><Link to="/free-entry" className="hover:text-white">Free entry (no device needed)</Link></li>
            <li><Link to="/account" className="hover:text-white">My tickets</Link></li>
          </ul>
        </div>
        <div>
          <p className="label mb-3 text-orange">Work with us</p>
          <ul className="space-y-2 text-white/80">
            <li><Link to="/partners" className="hover:text-white">Partners and sponsors</Link></li>
            <li><Link to="/buyers" className="hover:text-white">Fixers and trade buyers</Link></li>
            <li><Link to="/schools" className="hover:text-white">School drives</Link></li>
            <li><Link to="/rules" className="hover:text-white">Draw rules</Link></li>
            <li><Link to="/privacy" className="hover:text-white">Privacy</Link></li>
            <li><a href={`mailto:${SITE.contactEmail}`} className="hover:text-white">{SITE.contactEmail}</a></li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-5xl border-t border-white/20 pt-6 text-sm text-white/50">
        © {year} BrokeyDokey. 18+ UK residents only. No purchase necessary.
      </p>
    </footer>
  )
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-30 focus:bg-white focus:p-2">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
