import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import { academics } from '../../data/portfolioData'
import { sanitizeExternalUrl } from '../../utils/security'
import { useDevice } from '../../utils/useDevice'

export default function AcademicsPage() {
  const { isLowPower } = useDevice()
  const [openPreviews, setOpenPreviews] = useState<Record<string, boolean>>({})

  const togglePreview = (degree: string) => {
    setOpenPreviews((prev) => ({ ...prev, [degree]: !prev[degree] }))
  }

  return (
    <motion.section
      initial={isLowPower ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-12"
    >
      {/* Editorial Header */}
      <header className="border-b border-brass/50 pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
          04 // Academic Ledger
        </p>
        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-paper sm:text-5xl lg:text-6xl">
            Academics
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-paper/60">
            Chronological record of maritime training, cybersecurity credentials, and
            secondary education.
          </p>
        </div>
      </header>

      {/* Column Key Row (Desktop Brutalist Table Header) */}
      <div className="hidden border-b border-[var(--border)] pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/45 md:grid md:grid-cols-12 md:gap-6">
        <div className="md:col-span-3">Period</div>
        <div className="md:col-span-6">Qualification & Institution</div>
        <div className="md:col-span-3 md:text-right">Standing & Archive</div>
      </div>

      {/* Stark Vertical Timeline / Brutalist Table separated by 1px horizontal rules */}
      <div className="!mt-0 divide-y divide-[var(--border)] border-b border-[var(--border)]">
        {academics.map((item, idx) => {
          const isOpen = Boolean(openPreviews[item.degree])
          const safeUrl = sanitizeExternalUrl(item.url)

          return (
            <div key={item.degree} className="py-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline md:gap-6">
                {/* Col 1: Ordinal & Years */}
                <div className="md:col-span-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40">
                    {String(idx + 1).padStart(2, '0')} // Period
                  </span>
                  <div className="mt-1 font-mono text-lg font-semibold text-brass sm:text-xl">
                    {item.years}
                  </div>
                </div>

                {/* Col 2: Bold Qualification + Muted Institution */}
                <div className="md:col-span-6">
                  <h2 className="font-serif text-2xl font-semibold leading-snug tracking-tight text-paper sm:text-3xl">
                    {item.degree}
                  </h2>
                  <p className="mt-2.5 text-sm text-paper/65 sm:text-base">
                    {item.institution}
                  </p>
                </div>

                {/* Col 3: Result Standing & Interactive Institution Website Preview Toggle */}
                <div className="flex flex-wrap items-baseline justify-between gap-4 pt-2 md:col-span-3 md:flex-col md:items-end md:justify-start md:pt-0">
                  {item.result ? (
                    <span className="font-mono text-base font-semibold tracking-wide text-brass">
                      {item.result}
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">
                      Ongoing
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => togglePreview(item.degree)}
                    aria-expanded={isOpen}
                    className="inline-flex cursor-pointer items-center gap-1.5 border-b border-brass/50 pb-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/80 transition-colors hover:border-brass hover:text-brass"
                  >
                    <span>{isOpen ? 'Hide Preview' : 'Inspect Institution'}</span>
                    {isOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </button>
                </div>
              </div>

              {/* Inline Brutalist Archive Frame (Preserved Screenshot Preview) */}
              {isOpen && (
                <div className="mt-6 w-full border border-[var(--border)] bg-[#060F1D] md:ml-auto md:w-1/2">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-2.5">
                    <span className="truncate font-mono text-xs text-paper/75">
                      {item.displayUrl}
                    </span>
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-brass hover:underline"
                    >
                      <span>Visit Website</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                  <div className="h-56 w-full overflow-y-auto bg-[#040914] sm:h-64">
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                      title={`Open ${item.displayUrl}`}
                    >
                      <img
                        src={item.previewImage}
                        alt={`${item.institution} website preview`}
                        loading="lazy"
                        className="w-full object-top opacity-95 transition-opacity hover:opacity-100"
                      />
                    </a>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </motion.section>
  )
}
