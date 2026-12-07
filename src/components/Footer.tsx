import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile, identities } from '../data/portfolioData'
import { sanitizeExternalUrl } from '../utils/security'
import { EDITORIAL_ROUTES } from './Navbar'

export default function Footer() {
  const { theme } = useTheme()
  const year = new Date().getFullYear()
  const emailUrl = sanitizeExternalUrl(`mailto:${profile.email}`)
  const whatsappUrl = sanitizeExternalUrl(`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`)

  const socials = [
    { href: profile.socials.linkedin, label: 'LinkedIn' },
    { href: profile.socials.github, label: 'GitHub' },
  ].filter((s) => Boolean(s.href))

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      className="relative z-20 border-t border-[var(--border)] text-paper transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Rail Colophon — aligned cleanly under Layout rail */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] px-5 py-8 lg:col-span-3 lg:border-b-0 lg:border-r lg:px-8 lg:py-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
              {theme === 'maritime' ? 'Register // Maritime' : 'Register // Cyber'}
            </p>
            <p className="mt-2 font-sans text-sm font-medium text-paper/85">
              {identities[theme].label}
            </p>
          </div>
          <p className="font-mono text-[11px] tracking-[0.12em] text-paper/50">
            © {year} {profile.name}
          </p>
        </div>

        {/* Right Asymmetrical Editorial Footer Grid (extra bottom clearance on mobile for fixed audio button) */}
        <div className="grid gap-10 px-5 pb-16 pt-8 sm:grid-cols-12 sm:py-8 lg:col-span-9 lg:px-12 lg:py-10">
          {/* Affiliation Column */}
          <div className="sm:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
              Appointment
            </p>
            <p className="mt-2.5 font-sans text-base font-semibold text-paper">
              {profile.taglines[theme]}
            </p>
            <p className="mt-1 text-sm text-paper/65">{identities[theme].headline}</p>
            <p className="mt-1 text-xs text-paper/45">{identities[theme].description}</p>
          </div>

          {/* Index Routes Column */}
          <div className="sm:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
              Index
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {EDITORIAL_ROUTES.map((r) => (
                <li key={r.path}>
                  <Link
                    to={r.path}
                    className="inline-flex items-baseline gap-2 text-xs text-paper/70 transition-colors hover:text-brass"
                  >
                    <span className="font-mono text-[10px] tabular-nums text-paper/35">
                      {r.index}
                    </span>
                    <span>{r.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Correspondence Column */}
          <div className="flex flex-col justify-between gap-6 sm:col-span-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
                Correspondence
              </p>
              <ul className="mt-2.5 space-y-2 text-xs">
                <li>
                  <a
                    href={emailUrl}
                    className="editorial-link inline-flex items-center gap-1 break-all text-paper/80"
                  >
                    <span>{profile.email}</span>
                    <ArrowUpRight size={12} className="shrink-0 text-brass" />
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link inline-flex items-center gap-1 text-paper/80"
                  >
                    <span>{profile.whatsapp}</span>
                    <ArrowUpRight size={12} className="shrink-0 text-brass" />
                  </a>
                </li>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={sanitizeExternalUrl(s.href)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex items-center gap-1 text-paper/80"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight size={12} className="shrink-0 text-brass" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:text-right">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/55 transition-colors hover:text-brass"
              >
                <span>Return Top</span>
                <ArrowUp size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
