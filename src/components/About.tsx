import { motion, AnimatePresence } from 'framer-motion'
import { Anchor, Shield } from 'lucide-react'
import Section, { fadeUp, slideIn } from './Section'
import { useTheme } from '../context/ThemeContext'
import { profile, profileEducation } from '../data/portfolioData'

export default function About() {
  const { theme } = useTheme()
  const Icon = theme === 'cyber' ? Shield : Anchor
  const logo = profile.logos[theme]

  return (
    <Section id="about" title="About Me" index="01">
      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-start">

        {/* Bio block */}
        <div>
          <AnimatePresence mode="wait">
            <motion.p
              key={theme}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="text-base leading-[1.85] text-muted sm:text-lg"
            >
              {profile.bios[theme]}
            </motion.p>
          </AnimatePresence>

          {/* Logo */}
          <motion.div variants={fadeUp} className="mt-7">
            <AnimatePresence mode="wait">
              <motion.img
                key={theme}
                src={logo.src}
                alt={logo.alt}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.28 }}
                className="h-14 w-auto object-contain"
              />
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Education cards */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            {profileEducation[theme].map((c, i) => (
              <motion.div
                key={theme + c.degree}
                variants={slideIn}
                initial={{ opacity: 0, x: -32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 32 }}
                transition={{ delay: i * 0.08, duration: 0.38 }}
                whileHover={{ x: 6 }}
                className="glass-card flex items-start gap-4 p-5"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={18} />
                </span>
                <div>
                  <h3 className="font-semibold text-fg leading-snug">{c.degree}</h3>
                  <p className="mt-0.5 text-sm text-muted">{c.institution}</p>
                  <p className="mt-1.5 text-xs font-semibold tracking-wider text-accent uppercase">
                    {c.years}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
