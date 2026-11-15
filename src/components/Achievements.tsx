import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import Section, { slideIn } from './Section'
import { achievements } from '../data/portfolioData'

export default function Achievements() {
  if (!achievements.length) return null

  return (
    <Section id="achievements" title="Achievements" index="02">
      <div className="grid gap-5 sm:grid-cols-2">
        {achievements.map((a) => (
          <motion.div
            key={a.title + a.year}
            variants={slideIn}
            whileHover={{ y: -5, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            className="glass-card flex items-center gap-5 p-6"
          >
            {/* Medal icon */}
            <motion.div
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-600 text-amber-950 shadow-[0_0_24px_rgba(251,191,36,0.4)]"
            >
              <Award size={30} strokeWidth={2} />
            </motion.div>

            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-accent2">
                {a.year}
              </span>
              <h3 className="mt-1 text-xl font-bold text-fg leading-tight">{a.title}</h3>
              <p className="mt-1 text-sm text-muted leading-relaxed">{a.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
