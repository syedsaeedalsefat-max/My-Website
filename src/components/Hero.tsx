import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Anchor, Terminal, Trophy, GraduationCap, Mail, ChevronRight, ArrowDown } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile, identities, achievements } from '../data/portfolioData'
import { stagger, fadeUp, slideIn } from './Section'
import { useDevice } from '../utils/useDevice'

export default function Hero() {
  const { theme, setTheme } = useTheme()
  const { isMobile } = useDevice()
  const { scrollY } = useScroll()
  const photoY = useTransform(scrollY, [0, 600], [0, isMobile ? 0 : 70])
  const textY = useTransform(scrollY, [0, 600], [0, isMobile ? 0 : -30])

  type Tile = {
    key: string
    label: string
    sub: string
    icon: typeof Anchor
    onClick?: () => void
    href?: string
    active?: boolean
  }

  const tiles: Tile[] = [
    {
      key: 'maritime',
      label: identities.maritime.label,
      sub: identities.maritime.headline,
      icon: Anchor,
      onClick: () => setTheme('maritime'),
      active: theme === 'maritime',
    },
    {
      key: 'cyber',
      label: identities.cyber.label,
      sub: identities.cyber.headline,
      icon: Terminal,
      onClick: () => setTheme('cyber'),
      active: theme === 'cyber',
    },
    ...(achievements.length
      ? [{ key: 'ach', label: 'Achievements', sub: 'Medals & milestones', icon: Trophy, href: '#achievements' }]
      : []),
    { key: 'acad', label: 'Academics', sub: 'SSC · HSC · Diploma', icon: GraduationCap, href: '#academics' },
    { key: 'contact', label: 'Contact', sub: 'Get in touch', icon: Mail, href: '#contact' },
  ]

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-10 pt-20 sm:px-6 sm:pb-16 sm:pt-24"
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 sm:gap-12 lg:grid-cols-[1.15fr_1fr]">

        {/* ── LEFT: Identity block ── */}
        <motion.div
          style={isMobile ? undefined : { y: textY }}
          variants={stagger}
          initial="hidden"
          animate="show"
          className="order-2 text-center sm:text-left lg:order-1"
        >
          {/* Mode badge */}
          <AnimatePresence mode="wait">
            <motion.div
              key={theme}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className="mb-4 inline-flex items-center gap-2"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent/80">
                {theme === 'cyber' ? 'Cyber Mode Engaged' : 'Ready to Sail'}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Name */}
          <motion.h1
            variants={fadeUp}
            className="text-5xl font-extrabold leading-[1.05] tracking-tight text-fg sm:text-7xl lg:text-8xl"
          >
            Syed Saeed
            <span className="block grad-text">Al Sefat</span>
          </motion.h1>

          {/* Tagline badge + logo */}
          <motion.div
            variants={fadeUp}
            className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:justify-start"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={theme + 'tag'}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-1.5 text-sm font-semibold text-accent backdrop-blur-sm"
              >
                {profile.taglines[theme]}
              </motion.span>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.img
                key={theme + 'logo'}
                src={profile.logos[theme].src}
                alt={profile.logos[theme].alt}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25 }}
                className="h-8 w-auto object-contain sm:h-9"
              />
            </AnimatePresence>
          </motion.div>

          {/* Navigation cards */}
          <motion.div
            variants={stagger}
            className="mx-auto mt-8 flex max-w-md flex-col gap-2.5 sm:mx-0 sm:mt-10"
          >
            {tiles.map((t) => {
              const Icon = t.icon
              const Comp = t.href ? motion.a : motion.button
              return (
                <Comp
                  key={t.key}
                  href={t.href}
                  onClick={t.onClick}
                  variants={slideIn}
                  whileHover={isMobile ? undefined : { x: 6, scale: 1.015 }}
                  whileTap={{ scale: 0.975 }}
                  className={`glass-card group flex items-center gap-4 px-4 py-3 text-left ${
                    t.active
                      ? 'border-accent/60 shadow-[0_0_20px_-6px_var(--glow)]'
                      : ''
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                      t.active
                        ? 'bg-accent text-bg'
                        : 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-bg'
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-fg leading-snug">{t.label}</div>
                    <div className="text-xs text-muted mt-0.5 leading-tight">{t.sub}</div>
                  </div>
                  {t.active ? (
                    <span className="shrink-0 rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-accent uppercase">
                      Active
                    </span>
                  ) : (
                    <ChevronRight
                      size={16}
                      className="shrink-0 text-muted/50 transition group-hover:translate-x-1 group-hover:text-accent"
                    />
                  )}
                </Comp>
              )
            })}
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 hidden items-center gap-2 text-xs text-muted/60 sm:flex"
          >
            <ArrowDown size={13} className="animate-bounce" />
            Scroll to explore
          </motion.div>
        </motion.div>

        {/* ── RIGHT: Profile photo ── */}
        <div className="relative order-1 mx-auto w-full max-w-[200px] sm:max-w-xs lg:order-2 lg:max-w-none">
          {/* Glow backdrop blob */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-[12%] rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, var(--accent) 0%, var(--accent2) 60%, transparent 100%)' }}
          />

          {/* Spinning ring decoration */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-[6%] rounded-full border border-dashed border-accent/20 pointer-events-none"
          />

          {/* Photo */}
          <motion.div
            style={{ y: isMobile ? 0 : photoY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <img
              src={profile.profileImages[theme]}
              alt={profile.name}
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, #000 72%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, #000 72%, transparent 100%)',
              }}
              className="relative mx-auto block max-h-[36vh] w-full max-w-sm object-contain sm:max-h-none"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
