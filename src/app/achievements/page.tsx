import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { achievements, stats } from '../../data/portfolioData'
import { useDevice } from '../../utils/useDevice'

export default function AchievementsPage() {
  const { isLowPower } = useDevice()

  return (
    <motion.section
      initial={isLowPower ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-12"
    >
      {/* Editorial Header */}
      <header className="border-b border-brass/50 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-brass">
          03 // Honours & Milestones
        </p>
        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-serif text-4xl font-semibold leading-[1.02] tracking-tight text-paper sm:text-6xl">
            Achievements
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-paper/60">
            Recognised athletic discipline and academic benchmarks documented across
            national competition and formal studies.
          </p>
        </div>
      </header>

      {/* Stark Vertical Timeline — 1px horizontal dividing lines between milestones */}
      {achievements.length > 0 ? (
        <div className="relative border-l border-brass/35 pl-6 sm:pl-10">
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {achievements.map((item, idx) => (
              <div
                key={`${item.title}-${item.year}`}
                className="relative grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                {/* Sharp square brass node pinned on vertical timeline spine */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-12 h-2 w-2 bg-brass sm:-left-[45px]"
                />

                {/* Column 1: Bold Year + Index */}
                <div className="md:col-span-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40">
                    Entry {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="mt-1 font-serif text-4xl font-semibold tabular-nums text-brass sm:text-5xl">
                    {item.year}
                  </div>
                </div>

                {/* Column 2: Massive Title & Muted Context */}
                <div className="md:col-span-6">
                  <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-paper sm:text-5xl">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-paper/65">
                    {item.description}
                  </p>
                </div>

                {/* Column 3: Muted Classification */}
                <div className="md:col-span-3 md:text-right">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">
                    National Championship
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="border-y border-[var(--border)] py-12 font-serif text-xl italic text-paper/60">
          No recorded milestones at this time.
        </div>
      )}

      {/* Stark Brutalist Standing Benchmarks Table */}
      <div className="pt-4">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
            Key Standing Records
          </h2>
          <Link
            to="/academics"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/65 transition-colors hover:text-brass"
          >
            <span>Full Academic Ledger</span>
            <ArrowRight size={12} className="text-brass" />
          </Link>
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="grid grid-cols-12 items-baseline gap-4 py-5"
            >
              <span className="col-span-2 font-mono text-[11px] tabular-nums text-paper/40">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="col-span-6 font-serif text-xl font-medium text-paper sm:text-2xl">
                {stat.label}
              </span>
              <span className="col-span-4 text-right font-mono text-lg font-medium tabular-nums text-brass sm:text-xl">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
