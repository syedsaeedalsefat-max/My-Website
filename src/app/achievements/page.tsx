import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { X, Expand } from 'lucide-react'
import { achievements, type AchievementMedia } from '../../data/portfolioData'
import { useDevice } from '../../utils/useDevice'

export default function AchievementsPage() {
  const { isLowPower } = useDevice()
  const [selectedMedia, setSelectedMedia] = useState<AchievementMedia | null>(null)

  useEffect(() => {
    if (!selectedMedia) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMedia(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selectedMedia])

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
          03 // Honours &amp; Leadership
        </p>
        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-paper sm:text-5xl lg:text-6xl">
            Achievements
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-paper/65">
            National athletic distinction, leadership appointments, and formal milestones.
          </p>
        </div>
      </header>

      {/* Stark Vertical Timeline — 1px horizontal dividing lines between milestones */}
      {achievements.length > 0 ? (
        <div className="relative border-l border-brass/35 pl-6 sm:pl-10">
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {achievements.map((item, idx) => (
              <article
                key={`${item.title}-${item.year}`}
                className="relative py-10 sm:py-12"
              >
                {/* Sharp square brass node pinned on vertical timeline spine */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-12 h-2 w-2 bg-brass sm:-left-[45px]"
                />

                {/* Top Milestone Row */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline md:gap-8">
                  {/* Column 1: Bold Year + Index */}
                  <div className="md:col-span-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
                      Entry {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="mt-1 font-serif text-4xl font-semibold tabular-nums text-brass sm:text-5xl">
                      {item.year}
                    </div>
                  </div>

                  {/* Column 2: Bold Title & Context */}
                  <div className="md:col-span-6">
                    <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-paper sm:text-5xl">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-paper/75">
                      {item.description}
                    </p>
                  </div>

                  {/* Column 3: Classification */}
                  <div className="md:col-span-3 md:text-right">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass/80">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Curated Photographic Plates */}
                {item.images && item.images.length > 0 && (
                  <div className="mt-8 border-t border-[var(--border)] pt-8">
                    {item.images.length === 2 ? (
                      /* Balanced Dual Exhibit: Transparent Medal Artifact + Full Uncropped Trophy Portrait */
                      <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-12">
                        {/* Left (5 cols): Transparent Gold Medal */}
                        <figure className="group flex flex-col justify-between md:col-span-5">
                          <button
                            type="button"
                            onClick={() => setSelectedMedia(item.images![0])}
                            aria-label={`Inspect ${item.images[0].caption}`}
                            className="flex flex-1 cursor-pointer items-center justify-center py-4"
                          >
                            <img
                              src={item.images[0].src}
                              alt={item.images[0].alt}
                              loading="lazy"
                              className="max-h-[340px] w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          </button>

                          <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[var(--border)] pt-2.5">
                            <span className="text-xs leading-relaxed text-paper/75">
                              {item.images[0].caption}
                            </span>
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-brass/80">
                              Fig. {String(idx + 1)}.1
                            </span>
                          </figcaption>
                        </figure>

                        {/* Right (7 cols): Full Standing Trophy Portrait at exact 3:4 natural ratio */}
                        <figure className="group flex flex-col justify-between md:col-span-7 md:border-l md:border-[var(--border)] md:pl-8">
                          <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
                            <button
                              type="button"
                              onClick={() => setSelectedMedia(item.images![1])}
                              aria-label={`Inspect ${item.images[1].caption}`}
                              className="relative block w-full max-w-[290px] shrink-0 cursor-pointer overflow-hidden border border-[var(--border)] transition-colors duration-300 group-hover:border-brass/65"
                            >
                              <div className="relative aspect-[3/4] w-full overflow-hidden">
                                <img
                                  src={item.images[1].src}
                                  alt={item.images[1].alt}
                                  loading="lazy"
                                  className="h-full w-full object-cover object-center transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:brightness-[0.6]"
                                />
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute right-2.5 top-2.5 border border-brass/60 bg-[#0A192F] p-1.5 text-brass opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                >
                                  <Expand size={13} />
                                </span>
                              </div>
                            </button>

                            <div className="space-y-3 pb-1 text-xs leading-relaxed text-paper/65">
                              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                                Presentation Record
                              </p>
                              <p>{item.images[1].caption}</p>
                              <button
                                type="button"
                                onClick={() => setSelectedMedia(item.images![1])}
                                className="cursor-pointer border-b border-brass/50 pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/80 transition-colors hover:border-brass hover:text-brass"
                              >
                                Inspect Full Plate
                              </button>
                            </div>
                          </div>

                          <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[var(--border)] pt-2.5">
                            <span className="text-xs leading-relaxed text-paper/75">
                              Champion Trophy &amp; Gold Medal Presentation
                            </span>
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-brass/80">
                              Fig. {String(idx + 1)}.2
                            </span>
                          </figcaption>
                        </figure>
                      </div>
                    ) : (
                      /* Single Wide Milestone Plate + Editorial Note */
                      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
                        <figure className="group md:col-span-7">
                          <button
                            type="button"
                            onClick={() => setSelectedMedia(item.images![0])}
                            aria-label={`Inspect ${item.images![0].caption}`}
                            className="relative block w-full cursor-pointer overflow-hidden border border-[var(--border)] transition-colors duration-300 group-hover:border-brass/65"
                          >
                            <div className="relative aspect-video w-full overflow-hidden">
                              <img
                                src={item.images![0].src}
                                alt={item.images![0].alt}
                                loading="lazy"
                                className="h-full w-full object-cover object-center transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:brightness-[0.6]"
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute right-3 top-3 border border-brass/60 bg-[#0A192F] p-2 text-brass opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                              >
                                <Expand size={14} />
                              </span>
                            </div>
                          </button>
                        </figure>

                        <div className="flex h-full flex-col justify-between gap-6 md:col-span-5 md:border-l md:border-[var(--border)] md:pl-8">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                              Formation Plate
                            </p>
                            <p className="mt-3 font-display text-lg font-medium leading-relaxed text-paper/90">
                              {item.images![0].caption}
                            </p>
                          </div>

                          <div className="flex items-baseline justify-between border-t border-[var(--border)] pt-3">
                            <button
                              type="button"
                              onClick={() => setSelectedMedia(item.images![0])}
                              className="cursor-pointer border-b border-brass/50 pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/80 transition-colors hover:border-brass hover:text-brass"
                            >
                              Inspect Full Plate
                            </button>
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass/80">
                              Fig. {String(idx + 1)}.1
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="border-y border-[var(--border)] py-12 font-serif text-xl italic text-paper/60">
          No recorded milestones at this time.
        </div>
      )}

      {/* Architectural Lightbox Modal */}
      {createPortal(
        selectedMedia ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedMedia.caption}
            onClick={() => setSelectedMedia(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040914]/95 p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-3xl flex-col border border-brass/45 bg-[#0A192F]"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
                  Achievement Plate
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedMedia(null)}
                  aria-label="Close lightbox"
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/75 hover:text-brass"
                >
                  <span>Close</span>
                  <X size={15} />
                </button>
              </div>

              <div className="flex items-center justify-center bg-[#040914] p-4 sm:p-6">
                <img
                  src={selectedMedia.src}
                  alt={selectedMedia.alt}
                  className="max-h-[65vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="border-t border-[var(--border)] px-6 py-4">
                <p className="font-serif text-lg text-brass">{selectedMedia.caption}</p>
              </div>
            </div>
          </div>
        ) : null,
        document.body,
      )}
    </motion.section>
  )
}
