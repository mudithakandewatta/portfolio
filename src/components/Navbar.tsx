import { useEffect, useState } from 'react'
import Link from './Link'
import ThemeToggle from './ThemeToggle'
import { useLocation } from '../lib/router'

const links = [
  { to: '/#about', label: 'About' },
  { to: '/#projects', label: 'Projects' },
  { to: '/#experience', label: 'Experience' },
  { to: '/designs', label: 'Designs' },
  { to: '/#skills', label: 'Skills' },
  { to: '/#achievements', label: 'Achievements' },
  { to: '/#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = (to: string) =>
    `transition-colors ${to === pathname ? 'text-text' : 'hover:text-text'}`

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors ${
        scrolled ? 'bg-bg/80 backdrop-blur border-b border-border' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display font-semibold text-lg tracking-tight">
          Muditha<span className="text-accent"> Kandewatta</span>
        </Link>

        <div className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-7 text-sm text-text-muted">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass(link.to)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <button
            className="md:hidden text-text-muted"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul className="md:hidden flex flex-col gap-1 px-6 pb-4 text-sm text-text-muted bg-bg/95 border-b border-border">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`block py-2 ${linkClass(link.to)}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
