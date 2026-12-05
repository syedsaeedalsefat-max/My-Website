import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { achievements } from '../data/portfolioData'

export interface EditorialRoute {
  index: string
  path: string
  label: string
}

const BASE_ROUTES = [
  { path: '/', label: 'Overview' },
  { path: '/profile', label: 'Profile' },
  ...(achievements.length ? [{ path: '/achievements', label: 'Achievements' }] : []),
  { path: '/academics', label: 'Academics' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/contact', label: 'Contact' },
]

export const EDITORIAL_ROUTES: readonly EditorialRoute[] = BASE_ROUTES.map((r, i) => ({
  ...r,
  index: String(i + 1).padStart(2, '0'),
}))

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <header
      className="sticky top-0 z-30 border-b border-[var(--border)] text-paper transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 items-stretch">
        {/* Left Masthead Cell — aligned cleanly to layout left edge */}
        <div
          className={`col-span-7 flex items-center justify-between px-5 py-4 sm:col-span-6 lg:col-span-3 lg:px-8 ${
            isHome ? '' : 'lg:border-r lg:border-[var(--border)]'
          }`}
        >
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group inline-flex flex-col leading-none focus-visible:outline-brass"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brass">
              Folio // {theme === 'maritime' ? 'Sea' : 'Sec'}
            </span>
            <span className="mt-1 font-serif text-lg font-semibold tracking-tight text-paper transition-colors group-hover:text-brass sm:text-xl">
              S. S. Al Sefat
            </span>
          </Link>
        </div>

        {/* Right Editorial Nav + Mode Switcher Cell */}
        <div className="col-span-5 flex items-center justify-end gap-6 px-5 py-4 sm:col-span-6 lg:col-span-9 lg:justify-between lg:px-12">
          {/* Desktop Multi-Page Links with Clear Active State */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {EDITORIAL_ROUTES.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `group inline-flex items-baseline gap-1.5 border-b pb-1 text-xs uppercase tracking-[0.16em] transition-colors duration-200 ${
                        isActive
                          ? 'border-brass font-semibold text-brass'
                          : 'border-transparent font-medium text-paper/65 hover:border-paper/30 hover:text-paper'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            isActive
                              ? 'text-brass'
                              : 'text-paper/35 transition-colors group-hover:text-paper/65'
                          }`}
                        >
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sleek Typographic Mode Toggle ('Navy / Cyber') + Mobile Menu Button */}
          <div className="flex items-center gap-5">
            <div
              role="group"
              aria-label="Theme mode toggle"
              className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]"
            >
              <span className="hidden text-paper/35 xl:inline">Mode</span>
              <button
                type="button"
                onClick={() => setTheme('maritime')}
                aria-pressed={theme === 'maritime'}
                className={`cursor-pointer border-b pb-0.5 transition-colors ${
                  theme === 'maritime'
                    ? 'border-brass font-semibold text-brass'
                    : 'border-transparent text-paper/45 hover:text-paper'
                }`}
              >
                Navy
              </button>
              <span className="text-paper/30" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => setTheme('cyber')}
                aria-pressed={theme === 'cyber'}
                className={`cursor-pointer border-b pb-0.5 transition-colors ${
                  theme === 'cyber'
                    ? 'border-brass font-semibold text-brass'
                    : 'border-transparent text-paper/45 hover:text-paper'
                }`}
              >
                Cyber
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center gap-1.5 border border-[var(--border)] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:border-brass hover:text-brass lg:hidden"
            >
              {mobileOpen ? <X size={14} /> : <Menu size={14} />}
              <span className="hidden sm:inline">{mobileOpen ? 'Close' : 'Index'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer — solid naval register, hairline separated */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Primary"
          className="border-t border-[var(--border)] lg:hidden"
          style={{ backgroundColor: 'var(--bg-deep)' }}
        >
          <ul className="divide-y divide-[var(--border)]">
            {EDITORIAL_ROUTES.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-5 py-3.5 text-sm transition-colors ${
                      isActive
                        ? 'border-l-2 border-brass bg-[var(--surface)] font-medium text-brass'
                        : 'border-l-2 border-transparent text-paper/75 hover:text-paper'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs tabular-nums text-brass/80">
                      {item.index}
                    </span>
                    <span className="font-serif text-base tracking-wide">{item.label}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/40">
                    {item.path === '/' ? 'Home' : item.path.replace('/', '')}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
