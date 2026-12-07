import { useEffect, type ReactNode } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import BackgroundFX from './components/BackgroundFX'
import MusicPlayer from './components/MusicPlayer'
import Navbar, { EDITORIAL_ROUTES } from './components/Navbar'
import Footer from './components/Footer'
import { useTheme } from './context/ThemeContext'
import { identities, profile } from './data/portfolioData'
import { useDevice } from './utils/useDevice'

interface LayoutProps {
  children?: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const { theme } = useTheme()
  const { pathname } = useLocation()
  const { isMobile, isPortrait } = useDevice()
  const isHome = pathname === '/'

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  const activeRoute =
    EDITORIAL_ROUTES.find((r) =>
      r.path === '/' ? pathname === '/' : pathname.startsWith(r.path),
    ) ?? EDITORIAL_ROUTES[0]

  // Adapt atmospheric scrim orientation to device: bottom-weighted on portrait phones, left-only on laptops
  const scrimStyle = isHome
    ? isMobile || isPortrait
      ? theme === 'cyber'
        ? 'linear-gradient(180deg, rgba(7, 15, 28, 0.16) 0%, rgba(7, 15, 28, 0.56) 44%, rgba(7, 15, 28, 0.86) 100%)'
        : 'linear-gradient(180deg, rgba(10, 25, 47, 0.12) 0%, rgba(10, 25, 47, 0.44) 44%, rgba(10, 25, 47, 0.78) 100%)'
      : theme === 'cyber'
        ? 'linear-gradient(90deg, rgba(7, 15, 28, 0.84) 0%, rgba(7, 15, 28, 0.46) 38%, rgba(7, 15, 28, 0) 64%)'
        : 'linear-gradient(90deg, rgba(10, 25, 47, 0.68) 0%, rgba(10, 25, 47, 0.30) 36%, rgba(10, 25, 47, 0) 60%)'
    : undefined

  return (
    <div className="relative min-h-[100svh] text-paper">
      {/* Preserved full-viewport dynamic canvas (Maritime Video / Cyber Code Engine) */}
      <BackgroundFX />

      {/* Mild darkening overlay above video in Merchant Navy mode only; Cyber mode stays unaltered */}
      {theme === 'maritime' && <div className="bg-video-overlay" aria-hidden="true" />}

      {/* Atmospheric scrim: directional-only on Home so video remains vivid; gentle veil on subpages */}
      <div
        className="pointer-events-none fixed inset-0 z-10 transition-colors duration-500"
        style={isHome ? { background: scrimStyle } : { backgroundColor: 'var(--scrim)' }}
        aria-hidden="true"
      />

      {/* Global subtle film grain overlay covering the full viewport */}
      <div className="film-grain" aria-hidden="true" />

      {/* Editorial document shell */}
      <div className="relative z-20 flex min-h-[100svh] flex-col">
        <Navbar />

        {isHome ? (
          /* Full asymmetrical canvas on Home: anchors writing far left & keeps middle clear for video */
          <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 pb-12 pt-6 sm:px-8 lg:px-8 lg:pb-14 lg:pt-10">
            {children ?? <Outlet />}
          </main>
        ) : (
          /* Asymmetrical 12-Column Editorial CSS Grid on content pages */
          <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 lg:grid-cols-12">
            {/* Left Sticky Architectural Gutter / Folio Rail */}
            <aside className="hidden lg:col-span-3 lg:flex lg:flex-col lg:justify-between lg:border-r lg:border-[var(--border)] lg:px-8 lg:py-14">
              <div className="sticky top-28 space-y-8">
                <div>
                  <div className="font-serif text-5xl font-semibold leading-none text-brass/95">
                    {activeRoute.index}
                  </div>
                  <div className="mt-4 h-px w-10 bg-brass" />
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-paper/80">
                    {activeRoute.label}
                  </p>
                </div>

                <div className="border-t border-[var(--border)] pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
                    {identities[theme].label}
                  </p>
                  <p className="mt-2 font-sans text-base font-semibold leading-snug text-paper">
                    {profile.taglines[theme]}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-paper/65">
                    {identities[theme].headline}
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/40">
                {theme === 'maritime'
                  ? 'Seamanship · Watchkeeping · Command'
                  : 'Networks · Systems · Resilience'}
              </div>
            </aside>

            {/* Right Asymmetrical Editorial Content Stage */}
            <div className="min-w-0 px-5 py-10 sm:px-8 lg:col-span-9 lg:px-14 lg:py-14">
              {/* Compact mobile index bar preserving editorial cadence */}
              <div className="mb-8 flex items-baseline justify-between border-b border-[var(--border)] pb-3 lg:hidden">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass">
                  {activeRoute.index} / {activeRoute.label}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55">
                  {identities[theme].label}
                </span>
              </div>

              {children ?? <Outlet />}
            </div>
          </main>
        )}

        <Footer />
      </div>

      <MusicPlayer />
    </div>
  )
}
