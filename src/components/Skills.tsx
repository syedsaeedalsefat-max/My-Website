import { motion } from 'framer-motion'
import Section, { slideIn, stagger } from './Section'
import { skills } from '../data/portfolioData'

const groups = [
  { key: 'maritime', label: 'Maritime', emoji: '⚓' },
  { key: 'cyber',    label: 'Cyber & Tech', emoji: '🛡️' },
  { key: 'soft',     label: 'Soft Skills', emoji: '✦' },
] as const

export default function Skills() {
  const visible = groups.filter((g) => skills[g.key].length)
  if (!visible.length) return null

  return (
    <Section id="skills" title="Skills" index="02">
      <motion.div variants={stagger} className="grid gap-6 md:grid-cols-3">
        {visible.map((g) => (
          <motion.div key={g.key} variants={slideIn} className="glass-card p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="text-lg">{g.emoji}</span>
              <h3 className="font-bold text-fg tracking-tight">{g.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills[g.key].map((s) => (
                <motion.span
                  key={s}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="skill-tag"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
