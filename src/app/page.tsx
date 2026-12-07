import { Link } from 'react-router-dom'
import { motion, type Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile, identities, achievements, certifications } from '../data/portfolioData'
import { useDevice } from '../utils/useDevice'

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
  const { isMobile, isPortrait, canHover, isLowPower } = useDevice()

  // Snappier entrance on phones so touch interaction is never held up; unhurried cadence on laptops
  const staggerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: isMobile ? 0.06 : 0.14,
        delayChildren: isMobile ? 0.02 : 0.08,
      },
    },
  }

  const fadeVariants: Variants = {
    hidden: { opacity: 0, y: isMobile ? 8 : 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: isMobile ? 0.45 : 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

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
            key: 'martial-art',
            index: '03',
            label: 'Martial Art',
            meta: `${achievements[0].title} · ${achievements[0].year}`,
            to: '/martial-art',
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
    ...(certifications.length
      ? [
          {
            key: 'certification',
            index: achievements.length ? '05' : '04',
            label: 'Certification',
            meta: `Alison CPD · MuktoPaath (${certifications.length})`,
            to: '/certification',
          },
        ]
      : []),
    {
      key: 'contact',
      index: String(
        3 + (achievements.length ? 1 : 0) + (certifications.length ? 1 : 0),
      ).padStart(2, '0'),
      label: 'Contact',
      meta: 'Direct Dispatch',
      to: '/contact',
    },
  ]

  return (
    <section
      aria-label="Hero"
      className={`grid min-h-[calc(100svh-10.5rem)] grid-cols-1 items-center lg:grid-cols-12 lg:gap-0 ${
        isMobile ? 'gap-5 py-1' : 'gap-10'
      }`}
    >
      {/* ── LEFT EDGE: Editorial typography anchored far left ── */}
      <motion.div
        variants={isLowPower ? undefined : staggerVariants}
        initial={isLowPower ? false : 'hidden'}
        animate="show"
        className="relative z-20 order-2 lg:order-1 lg:col-span-5"
      >
        {/* Small, tracked-out, uppercase label above the name */}
        <motion.p
          variants={fadeVariants}
          className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass"
        >
          {theme === 'cyber' ? 'Cyber Mode Engaged' : 'Ready to Sail'}
        </motion.p>

        {/* Executive Display Headline */}
        <motion.h1
          variants={fadeVariants}
          className={`mt-2.5 font-display font-bold leading-[1.03] tracking-[-0.03em] text-paper sm:mt-3 sm:text-[3.75rem] lg:text-[4.25rem] xl:text-[4.75rem] ${
            isMobile ? 'text-[2.25rem]' : 'text-[2.75rem]'
          }`}
        >
          <span className="block whitespace-nowrap">Syed Saeed</span>
          <span className="mt-0.5 block font-semibold text-paper/90">Al Sefat</span>
        </motion.h1>

        {/* Role Attribution + Active Mode Crest Logo (MISC in Navy / AWS in Cyber) */}
        <motion.div
          variants={fadeVariants}
          className={`border-l-2 border-brass/80 pl-4 ${
            isMobile ? 'mt-4 space-y-2.5' : 'mt-5 space-y-3'
          }`}
        >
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

          <div>
            {theme === 'maritime' ? (
              <span className="misc-logo-badge inline-flex items-center border-2 border-brass bg-[#E6ECF3] px-3 py-1.5 sm:px-3.5 sm:py-2">
                <img
                  src={profile.logos[theme].src}
                  alt={profile.logos[theme].alt}
                  className="relative z-10 h-8 w-auto shrink-0 object-contain sm:h-10"
                />
                <span aria-hidden="true" className="misc-logo-sheen" />
              </span>
            ) : (
              <img
                src={profile.logos[theme].src}
                alt={profile.logos[theme].alt}
                className="h-9 w-auto shrink-0 object-contain sm:h-12"
              />
            )}
          </div>
        </motion.div>

        {/* Minimalist 1px-bordered interactive text list */}
        <motion.nav
          variants={fadeVariants}
          aria-label="Hero Directory"
          className={`w-full max-w-[27.5rem] border-y border-brass/30 ${
            isMobile ? 'mt-5' : 'mt-8'
          }`}
        >
          <ul className="divide-y divide-[var(--border)]">
            {listItems.map((item) => {
              const rowClass = `group flex w-full items-baseline justify-between gap-3 text-left transition-colors duration-200 ${
                isMobile ? 'py-2.5' : 'py-3.5'
              } ${
                item.active
                  ? 'text-brass'
                  : canHover
                    ? 'text-paper hover:text-brass'
                    : 'text-paper active:text-brass'
              }`

              const rowInner = (
                <>
                  <span className="flex min-w-0 items-baseline gap-3.5">
                    <span
                      className={`shrink-0 text-[11px] font-medium tabular-nums transition-colors ${
                        item.active
                          ? 'text-brass'
                          : canHover
                            ? 'text-paper/50 group-hover:text-brass'
                            : 'text-paper/50'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span
                      className={`inline-block whitespace-nowrap font-display text-lg font-semibold tracking-[-0.015em] sm:text-[1.2rem] ${
                        canHover
                          ? 'transition-transform duration-300 ease-out group-hover:translate-x-2'
                          : ''
                      }`}
                    >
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
                        className={`text-paper/50 ${
                          canHover
                            ? 'transition-all duration-300 group-hover:translate-x-1 group-hover:text-brass'
                            : ''
                        }`}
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

      {/* ── RIGHT SIDE: Transparent Portrait (compact on portrait phones so text stays on screen) ── */}
      <motion.div
        initial={isLowPower ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: isMobile ? 0.55 : 1.15,
          ease: [0.22, 1, 0.36, 1],
          delay: isMobile ? 0.05 : 0.15,
        }}
        className="relative z-10 order-1 flex items-end justify-center lg:order-2 lg:col-span-5 lg:col-start-8 lg:justify-end"
      >
        <img
          src={profile.profileImages[theme]}
          alt={profile.name}
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, #000 84%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, #000 84%, transparent 100%)',
          }}
          className={`block w-auto object-contain contrast-[1.08] brightness-[0.98] lg:max-h-[76vh] ${
            isMobile && isPortrait ? 'max-h-[26vh]' : 'max-h-[38vh] sm:max-h-[48vh]'
          }`}
        />
      </motion.div>
    </section>
  )
}
