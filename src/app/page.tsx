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
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
}

const slowFade: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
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
      meta: profile.taglines.maritime,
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
      className="grid min-h-[calc(100svh-10.5rem)] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-0"
    >
      {/* ── LEFT EDGE: Editorial typography anchored far left, leaving middle open for bg video ── */}
      <motion.div
        variants={isLowPower ? undefined : slowStagger}
        initial={isLowPower ? false : 'hidden'}
        animate="show"
        className="relative z-20 order-2 lg:order-1 lg:col-span-5"
      >
        {/* Small, tracked-out, uppercase label above the name */}
        <motion.p
          variants={slowFade}
          className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass"
        >
          {theme === 'cyber' ? 'Cyber Mode Engaged' : 'Ready to Sail'}
        </motion.p>

        {/* Executive Display Headline */}
        <motion.h1
          variants={slowFade}
          className="mt-3 font-display text-[2.75rem] font-bold leading-[1.03] tracking-[-0.03em] text-paper sm:text-[3.75rem] lg:text-[4.25rem] xl:text-[4.75rem]"
        >
          <span className="block whitespace-nowrap">Syed Saeed</span>
          <span className="mt-0.5 block font-semibold text-paper/90">Al Sefat</span>
        </motion.h1>

        {/* Role Attribution + Dual Institutional Logo Plates */}
        <motion.div variants={slowFade} className="mt-5 space-y-3.5 border-l-2 border-brass/80 pl-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-base font-semibold tracking-tight text-brass sm:text-lg">
              {profile.taglines[theme]}
            </span>
            <span className="text-paper/35" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-paper/85">
              {profile.logos[theme].alt}
            </span>
          </div>

          {/* Both MISC and AWS logos visibly displayed & clickable to toggle mode */}
          <div className="flex flex-wrap items-center gap-3">
            {(['maritime', 'cyber'] as const).map((modeKey) => {
              const isSelected = theme === modeKey
              return (
                <button
                  key={modeKey}
                  type="button"
                  onClick={() => setTheme(modeKey)}
                  aria-pressed={isSelected}
                  title={`Switch to ${identities[modeKey].label} (${profile.logos[modeKey].alt})`}
                  className={`inline-flex cursor-pointer items-center bg-[#F4F4F0] px-3 py-1.5 transition-all duration-200 ${
                    isSelected
                      ? 'border-2 border-brass opacity-100'
                      : 'border border-paper/30 opacity-75 hover:border-brass/70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={profile.logos[modeKey].src}
                    alt={profile.logos[modeKey].alt}
                    className="h-8 w-auto object-contain sm:h-9"
                  />
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Minimalist 1px-bordered interactive text list */}
        <motion.nav
          variants={slowFade}
          aria-label="Hero Directory"
          className="mt-8 w-full max-w-[27.5rem] border-y border-brass/30"
        >
          <ul className="divide-y divide-[var(--border)]">
            {listItems.map((item) => {
              const rowClass = `group flex w-full items-baseline justify-between gap-3 py-3.5 text-left transition-colors duration-300 ${
                item.active ? 'text-brass' : 'text-paper hover:text-brass'
              }`

              const rowInner = (
                <>
                  <span className="flex min-w-0 items-baseline gap-3.5">
                    <span
                      className={`shrink-0 text-[11px] font-medium tabular-nums transition-colors ${
                        item.active
                          ? 'text-brass'
                          : 'text-paper/50 group-hover:text-brass'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="inline-block whitespace-nowrap font-display text-lg font-semibold tracking-[-0.015em] transition-transform duration-300 ease-out group-hover:translate-x-2 sm:text-[1.2rem]">
                      {item.label}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2.5">
                    <span className="hidden text-[11px] font-medium tracking-[0.06em] text-paper/65 transition-colors group-hover:text-paper/95 sm:inline">
                      {item.meta}
                    </span>
                    {item.active ? (
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brass">
                        Active
                      </span>
                    ) : (
                      <ArrowRight
                        size={14}
                        className="text-paper/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brass"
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

      {/* ── MIDDLE COLUMNS 6-7 INTENTIONALLY OPEN SO BG VIDEO / CYBER CANVAS SHOWS CLEARLY ── */}

      {/* ── RIGHT SIDE: Pure Transparent Cutout Portrait ONLY (zero black/dark box) ── */}
      <motion.div
        initial={isLowPower ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="relative z-10 order-1 flex items-end justify-center lg:order-2 lg:col-span-5 lg:col-start-8 lg:justify-end"
      >
        <img
          src={profile.profileImages[theme]}
          alt={profile.name}
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, #000 84%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, #000 84%, transparent 100%)',
          }}
          className="block max-h-[38vh] w-auto object-contain contrast-[1.08] brightness-[0.98] sm:max-h-[48vh] lg:max-h-[76vh]"
        />
      </motion.div>
    </section>
  )
}
