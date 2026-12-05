import { Link } from 'react-router-dom'
import { motion, type Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile, identities, achievements } from '../data/portfolioData'
import { useDevice } from '../utils/useDevice'

const slowStagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
  },
}

const slowFade: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.95,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

interface NavListItem {
  key: string
  index: string
  label: string
  meta: string
  onClick?: () => void
  to?: string
  active?: boolean
}

export default function HomePage() {
  const { theme, setTheme } = useTheme()
  const { isLowPower } = useDevice()

  const listItems: NavListItem[] = [
    {
      key: 'maritime',
      index: '01',
      label: identities.maritime.label,
      meta: identities.maritime.headline,
      onClick: () => setTheme('maritime'),
      active: theme === 'maritime',
    },
    {
      key: 'cyber',
      index: '02',
      label: identities.cyber.label,
      meta: profile.taglines.cyber,
      onClick: () => setTheme('cyber'),
      active: theme === 'cyber',
    },
    ...(achievements.length
      ? [
          {
            key: 'achievements',
            index: '03',
            label: 'Achievements',
            meta: `${achievements[0].title} · ${achievements[0].year}`,
            to: '/achievements',
          },
        ]
      : []),
    {
      key: 'academics',
      index: achievements.length ? '04' : '03',
      label: 'Academics',
      meta: 'SSC · HSC · Diploma',
      to: '/academics',
    },
    {
      key: 'contact',
      index: achievements.length ? '05' : '04',
      label: 'Contact',
      meta: 'Direct Dispatch',
      to: '/contact',
    },
  ]

  return (
    <section
      aria-label="Hero"
      className="grid min-h-[calc(100svh-12rem)] grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-0"
    >
      {/* ── LEFT COLUMN: Massive Serif Name & Editorial Directory (overlaps portrait slightly) ── */}
      <motion.div
        variants={isLowPower ? undefined : slowStagger}
        initial={isLowPower ? false : 'hidden'}
        animate="show"
        className="relative z-20 md:col-span-8 md:col-start-1 md:row-start-1 md:pr-6"
      >
        {/* Small, tracked-out, uppercase label */}
        <motion.p
          variants={slowFade}
          className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-brass"
        >
          {theme === 'cyber' ? 'Cyber Mode Engaged' : 'Ready to Sail'}
        </motion.p>

        {/* Massive Editorial Serif Headline overlapping portrait canvas */}
        <motion.h1
          variants={slowFade}
          className="mt-4 font-serif text-[3rem] font-semibold leading-[0.96] tracking-[-0.02em] text-paper sm:text-[4.4rem] lg:text-[5.25rem] xl:text-[5.75rem]"
        >
          <span className="block">Syed Saeed</span>
          <span className="mt-1 block italic font-medium text-paper/95">Al Sefat</span>
        </motion.h1>

        {/* Subtle Role Attribution + Institution Line */}
        <motion.div
          variants={slowFade}
          className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-l border-brass/70 pl-4"
        >
          <span className="font-serif text-lg italic text-brass sm:text-xl">
            {profile.taglines[theme]}
          </span>
          <span className="text-paper/30" aria-hidden="true">
            —
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-paper/70">
            {profile.logos[theme].alt}
          </span>
        </motion.div>

        {/* Minimalist 1px-bordered interactive text navigation list */}
        <motion.nav
          variants={slowFade}
          aria-label="Hero Directory"
          className="mt-10 w-full border-y border-brass/25 md:max-w-[54%] lg:max-w-[26rem]"
        >
          <ul className="divide-y divide-[var(--border)]">
            {listItems.map((item) => {
              const rowClass = `group flex w-full items-baseline justify-between gap-4 py-3.5 text-left transition-colors duration-300 ${
                item.active ? 'text-brass' : 'text-paper hover:text-brass'
              }`

              const rowInner = (
                <>
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-[11px] tabular-nums transition-colors ${
                        item.active
                          ? 'text-brass'
                          : 'text-paper/40 group-hover:text-brass'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="inline-block font-serif text-xl tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-2 sm:text-2xl">
                      {item.label}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-3">
                    <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-paper/45 transition-colors group-hover:text-paper/75 sm:inline">
                      {item.meta}
                    </span>
                    {item.active ? (
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                        Active
                      </span>
                    ) : (
                      <ArrowRight
                        size={14}
                        className="text-paper/35 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brass"
                      />
                    )}
                  </span>
                </>
              )

              return (
                <li key={item.key}>
                  {item.to ? (
                    <Link to={item.to} className={rowClass}>
                      {rowInner}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={item.onClick}
                      aria-pressed={item.active}
                      className={`${rowClass} cursor-pointer`}
                    >
                      {rowInner}
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        </motion.nav>
      </motion.div>

      {/* ── RIGHT COLUMN: Moody High-Contrast Portrait (tucked slightly beneath heading tail) ── */}
      <motion.div
        initial={isLowPower ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="relative z-10 md:col-span-6 md:col-start-7 md:row-start-1"
      >
        <div className="relative ml-auto max-w-md border border-[var(--border)] bg-[#060F1D]">
          {/* Brass hairline accent along top frame border */}
          <div className="h-px w-full bg-brass/50" aria-hidden="true" />

          {/* Studio portrait plate */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#060F1D]">
            {/* Directional side dark shadow to preserve crisp left-edge legibility where title overlaps */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-24 md:block"
              style={{
                background:
                  'linear-gradient(90deg, rgba(6, 15, 29, 0.85) 0%, rgba(6, 15, 29, 0) 100%)',
              }}
            />

            <img
              src={profile.profileImages[theme]}
              alt={profile.name}
              className="h-full w-full object-cover object-top contrast-[1.15] saturate-[0.82] brightness-[0.94] transition-transform duration-700"
            />

            {/* Deep bottom vignette so suit tail merges cleanly into architectural frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/3"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6, 15, 29, 0) 0%, #060F1D 100%)',
              }}
            />

            {/* Subdued editorial plate caption */}
            <div className="absolute inset-x-4 bottom-3 z-20 flex items-center justify-between border-t border-paper/15 pt-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/65">
              <span>Plate 01 // {theme === 'maritime' ? 'Navy' : 'Cyber'}</span>
              <span className="text-brass">{identities[theme].label}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
