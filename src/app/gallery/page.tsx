import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { gallery as allPhotos } from '../../data/portfolioData'
import { useTheme } from '../../context/ThemeContext'
import { useDevice } from '../../utils/useDevice'

/** Preserves each photograph's exact native aspect ratio so no subjects or text clip. */
const ASPECT_BY_SRC: Record<string, string> = {
  '/images/gallery/polaris-visit.jpg': 'aspect-square',
  '/images/gallery/firefighting.jpg': 'aspect-video',
  '/images/gallery/semester-end.jpg': 'aspect-video',
  '/images/gallery/hsc-farewell.jpg': 'aspect-[4/3]',
  '/images/gallery/band-commander.jpg': 'aspect-video',
  '/images/gallery/house-flag-holder.jpg': 'aspect-video',
}

/** Curated broken, asymmetrical editorial grid slots matching each mode cleanly. */
function getMasonrySlot(
  src: string,
  index: number,
  total: number,
): {
  colClass: string
  aspectClass: string
  plateLabel: string
} {
  const aspectClass = ASPECT_BY_SRC[src] ?? 'aspect-[4/3]'

  if (total <= 2) {
    return index === 0
      ? {
          colClass: 'md:col-span-7',
          aspectClass,
          plateLabel: 'Campus Lead',
        }
      : {
          colClass: 'md:col-span-5 md:mt-14',
          aspectClass,
          plateLabel: 'Formation Offset',
        }
  }

  if (total === 3) {
    // Cyber mode: two upper spreads + panoramic closing plate
    if (index === 0) {
      return {
        colClass: 'md:col-span-6',
        aspectClass,
        plateLabel: 'Cohort Archive',
      }
    }
    if (index === 1) {
      return {
        colClass: 'md:col-span-6 md:mt-14',
        aspectClass,
        plateLabel: 'Cadet Leadership',
      }
    }
    return {
      colClass: 'md:col-span-12',
      aspectClass,
      plateLabel: 'Annual Parade · 2019',
    }
  }

  if (total === 6 && index === 5) {
    return {
      colClass: 'md:col-span-12',
      aspectClass,
      plateLabel: 'Annual Parade · 2019',
    }
  }

  switch (index % 5) {
    case 0:
      return {
        colClass: 'md:col-span-6',
        aspectClass,
        plateLabel: 'Vessel Lead',
      }
    case 1:
      return {
        colClass: 'md:col-span-6 md:mt-14',
        aspectClass,
        plateLabel: 'Training Offset',
      }
    case 2:
      return {
        // Full-bleed panoramic anchor spanning all 12 editorial columns cleanly
        colClass: 'md:col-span-12',
        aspectClass,
        plateLabel: 'Full-Span Feature',
      }
    case 3:
      return {
        colClass: 'md:col-span-7',
        aspectClass,
        plateLabel: 'Cohort Archive',
      }
    default:
      return {
        colClass: 'md:col-span-5 md:mt-12',
        aspectClass,
        plateLabel: 'Closing Plate',
      }
  }
}

export default function GalleryPage() {
  const { theme } = useTheme()
  const { isLowPower, canHover, isMobile } = useDevice()
  // Preserve condition: Maritime-only photos hidden in Cyber mode
  const photos = allPhotos.filter((g) => !(theme === 'cyber' && g.maritimeOnly))
  const [activeIdx, setActiveIdx] = useState<number | null>(null)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    setActiveIdx(null)
  }, [theme])

  const stepPhoto = (next: number) => {
    if (!photos.length) return
    setActiveIdx((next + photos.length) % photos.length)
  }

  useEffect(() => {
    if (activeIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null)
      if (e.key === 'ArrowRight') stepPhoto(activeIdx + 1)
      if (e.key === 'ArrowLeft') stepPhoto(activeIdx - 1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx, photos.length])

  const current = activeIdx !== null ? photos[activeIdx] : null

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
          05 // Photographic Archive
        </p>
        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-paper sm:text-5xl lg:text-6xl">
            Gallery
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-paper/65">
            {theme === 'maritime'
              ? 'Field dispatches, onboard familiarisation, and academy cohort plates.'
              : 'Collegiate and parade leadership records curated for Cyber Security view.'}
          </p>
        </div>
      </header>

      {/* Curated Broken Asymmetrical Grid */}
      {photos.length > 0 ? (
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-12 md:grid-cols-12">
          {photos.map((photo, idx) => {
            const slot = getMasonrySlot(photo.src, idx, photos.length)
            return (
              <figure key={photo.src} className={`group relative ${slot.colClass}`}>
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Inspect ${photo.title}`}
                  className={`relative block w-full cursor-pointer overflow-hidden border border-[var(--border)] bg-[#060F1D] text-left transition-colors duration-300 ${
                    canHover ? 'group-hover:border-brass/70' : 'active:border-brass/70'
                  } ${slot.aspectClass}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className={`h-full w-full object-cover object-center transition-all duration-500 ease-out ${
                      canHover
                        ? 'group-hover:scale-[1.025] group-hover:brightness-[0.36]'
                        : 'active:scale-[0.99]'
                    }`}
                  />

                  {/* Dark veil on hover revealing brass-gold caption (pointer/hover devices only) */}
                  {canHover && (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#060F1D]/65 opacity-0 transition-opacity duration-300 md:group-hover:opacity-100"
                      />

                      <div className="pointer-events-none absolute inset-0 hidden flex-col justify-between p-6 opacity-0 transition-opacity duration-300 md:flex md:group-hover:opacity-100 lg:p-8">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-brass">
                          <span>{slot.plateLabel}</span>
                          <span className="border border-brass/50 bg-[#0A192F]/80 p-1.5">
                            <Expand size={12} />
                          </span>
                        </div>

                        <div className="border-t border-brass/45 pt-4">
                          <h2 className="font-serif text-2xl font-medium text-brass lg:text-3xl">
                            {photo.title}
                          </h2>
                          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-brass/90">
                            {photo.caption}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </button>

                {/* Clean hairline museum label visible at rest */}
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-2.5">
                  <div className="min-w-0">
                    <h2
                      className={`truncate font-serif text-base font-medium text-paper transition-colors sm:text-lg ${
                        canHover ? 'group-hover:text-brass' : ''
                      }`}
                    >
                      {photo.title}
                    </h2>
                    <p
                      className={`mt-0.5 text-xs text-paper/65 ${
                        canHover ? 'md:hidden' : ''
                      }`}
                    >
                      {photo.caption}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-brass/80">
                    Plate {String(idx + 1).padStart(2, '0')}
                  </span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      ) : (
        <div className="border-y border-[var(--border)] py-12 font-serif text-xl italic text-paper/60">
          No photographic entries available for this mode.
        </div>
      )}

      {/* Architectural Lightbox Modal */}
      {createPortal(
        current && activeIdx !== null ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040914]/95 p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col border border-brass/45 bg-[#0A192F]"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
                  Plate {String(activeIdx + 1).padStart(2, '0')} /{' '}
                  {String(photos.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="Close lightbox"
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/75 hover:text-brass"
                >
                  <span>Close</span>
                  <X size={15} />
                </button>
              </div>

              <div
                className="relative flex touch-pan-y items-center justify-center bg-[#040914] p-3 sm:p-6"
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null || photos.length <= 1) return
                  const endX = e.changedTouches[0]?.clientX
                  const startX = touchStartX.current
                  touchStartX.current = null
                  if (typeof endX !== 'number') return
                  const dx = endX - startX
                  if (Math.abs(dx) > 40) {
                    stepPhoto(dx < 0 ? activeIdx + 1 : activeIdx - 1)
                  }
                }}
              >
                <img
                  src={current.src}
                  alt={current.title}
                  className="max-h-[60vh] w-auto max-w-full object-contain sm:max-h-[64vh]"
                />

                {photos.length > 1 && canHover && !isMobile && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepPhoto(activeIdx - 1)}
                      aria-label="Previous plate"
                      className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer border border-[var(--border)] bg-[#0A192F] p-2.5 text-paper transition-colors hover:border-brass hover:text-brass"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepPhoto(activeIdx + 1)}
                      aria-label="Next plate"
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border border-[var(--border)] bg-[#0A192F] p-2.5 text-paper transition-colors hover:border-brass hover:text-brass"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-4 border-t border-[var(--border)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="min-w-0">
                  <h3 className="font-serif text-xl text-brass sm:text-2xl">{current.title}</h3>
                  <p className="mt-1 text-sm text-paper/75">{current.caption}</p>
                </div>

                {photos.length > 1 && (!canHover || isMobile) && (
                  <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[var(--border)] pt-3 sm:border-t-0 sm:pt-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">
                      Swipe or tap
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => stepPhoto(activeIdx - 1)}
                        aria-label="Previous plate"
                        className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[var(--border)] bg-[#0A192F] text-paper transition-colors active:border-brass active:text-brass"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepPhoto(activeIdx + 1)}
                        aria-label="Next plate"
                        className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[var(--border)] bg-[#0A192F] text-paper transition-colors active:border-brass active:text-brass"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null,
        document.body,
      )}
    </motion.section>
  )
}
