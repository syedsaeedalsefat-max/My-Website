import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, Globe, ExternalLink, X, ChevronDown } from 'lucide-react'
import Section, { slideIn, stagger } from './Section'
import { academics } from '../data/portfolioData'

export default function Academics() {
  const [openDegrees, setOpenDegrees] = useState<Record<string, boolean>>({})

  if (!academics.length) return null

  const toggleBox = (degree: string) => {
    setOpenDegrees((prev) => ({ ...prev, [degree]: !prev[degree] }))
  }

  return (
    <Section id="academics" title="Academics" index="03">
      <motion.div variants={stagger} className="grid items-start gap-5 md:grid-cols-2">
        {academics.map((a) => {
          const isOpen = !!openDegrees[a.degree]
          return (
            <div key={a.degree} className="flex flex-col">
              <motion.button
                type="button"
                onClick={() => toggleBox(a.degree)}
                variants={slideIn}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className={`glass-card w-full cursor-pointer p-6 text-left transition ${
                  isOpen ? 'border-accent/60 shadow-[0_0_20px_-6px_var(--glow)]' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <GraduationCap size={20} />
                  </span>
                  <span className="text-xs font-bold tracking-widest uppercase text-accent2 mt-1">
                    {a.years}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-fg leading-snug">{a.degree}</h3>
                <p className="mt-1 text-sm text-muted">{a.institution}</p>

                <div className="mt-4 flex items-center justify-between">
                  {a.result && (
                    <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-bold text-accent">
                      {a.result}
                    </span>
                  )}
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="ml-auto text-muted"
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </div>
              </motion.button>

              {/* Expandable mini-screen */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -8 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="overflow-hidden pt-2"
                  >
                    <div
                      className="glass-card overflow-hidden"
                      style={{ boxShadow: '0 12px 32px -8px var(--glow)' }}
                    >
                      {/* Browser bar */}
                      <div className="flex items-center justify-between border-b border-line bg-black/40 px-4 py-2.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <Globe size={13} className="shrink-0 text-accent" />
                          <a
                            href={a.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="truncate font-mono text-xs text-accent hover:underline"
                          >
                            {a.displayUrl}
                          </a>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={a.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-bg hover:brightness-110 transition"
                          >
                            Visit <ExternalLink size={11} />
                          </a>
                          <button
                            type="button"
                            onClick={() => toggleBox(a.degree)}
                            aria-label="Close preview"
                            className="p-1 text-muted hover:text-fg transition"
                          >
                            <X size={15} />
                          </button>
                        </div>
                      </div>

                      {/* Screenshot preview */}
                      <div className="relative h-48 w-full overflow-y-auto overscroll-contain bg-black sm:h-56">
                        <a
                          href={a.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full"
                          title={`Open ${a.displayUrl}`}
                        >
                          <img
                            src={a.previewImage}
                            alt={`${a.institution} website preview`}
                            loading="lazy"
                            className="w-full object-top"
                          />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </motion.div>
    </Section>
  )
}
