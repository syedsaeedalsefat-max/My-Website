import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import Section, { slideIn, stagger } from './Section'
import { extraCurricular } from '../data/portfolioData'

export default function ExtraCurricular() {
  if (!extraCurricular.length) return null

  return (
    <Section id="extra" title="Activities" index="05">
      <motion.div variants={stagger} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {extraCurricular.map((e, i) => (
          <motion.div
            key={e.title}
            variants={slideIn}
            whileHover={{ y: -6, scale: 1.015 }}
            className="glass-card p-6"
          >
            {/* Number badge */}
            <div className="mb-4 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Zap size={18} />
              </span>
              <span className="font-mono text-xs text-muted/50 tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="font-bold text-fg leading-snug">{e.title}</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">{e.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
