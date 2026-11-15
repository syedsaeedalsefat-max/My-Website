import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Anchor, Terminal, Menu, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { navLinks, skills, achievements, extraCurricular } from '../data/portfolioData'

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const hasContent: Record<string, boolean> = {
    skills: Object.values(skills).some((s) => s.length),
    achievements: achievements.length > 0,
    extra: extraCurricular.length > 0,
  }
  const links = navLinks.filter((l) => hasContent[l.id] !== false)

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-bg/85 backdrop-blur-xl shadow-[0_1px_0_var(--border)]'
          : 'bg-transparent'
      }`}
    >
      {/* Scroll progress bar */}
      <motion.div
        style={{
          scaleX: progress,
          background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
          boxShadow: '0 0 8px var(--glow)',
        }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left"
      />

      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Logo */}
        <a
          href="#top"
          className="flex items-center gap-2 font-bold tracking-tight text-fg text-lg select-none"
        >
          <span className="grad-text font-extrabold tracking-widest">SEFAT</span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="nav-link">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: mode toggle + hamburger */}
        <div className="flex items-center gap-3">
          {/* Pill mode toggle */}
          <div className="mode-pill">
            {(['maritime', 'cyber'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`mode-pill-btn ${theme === t ? 'active' : ''}`}
                aria-label={`Switch to ${t} mode`}
              >
                {theme === t && (
                  <motion.span
                    layoutId="mode-pill-bg"
                    className="absolute inset-0 rounded-full bg-accent"
                    style={{ zIndex: -1 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                  />
                )}
                {t === 'maritime' ? <Anchor size={13} /> : <Terminal size={13} />}
                <span>{t === 'maritime' ? 'Navy' : 'Cyber'}</span>
              </button>
            ))}
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden rounded-full p-2 text-muted hover:text-fg hover:bg-surface/60 transition"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-line bg-bg/95 backdrop-blur-xl md:hidden"
          >
            {links.map((l, i) => (
              <motion.li
                key={l.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-6 py-3.5 text-muted hover:text-accent font-medium transition border-b border-line/40"
                >
                  <span className="text-accent/50 text-xs font-mono tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {l.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
