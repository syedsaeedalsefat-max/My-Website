import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { gallery as allPhotos } from '../../data/portfolioData'
import { useTheme } from '../../context/ThemeContext'
import { useDevice } from '../../utils/useDevice'

/** Maps gallery item indices to broken, asymmetrical full-bleed and offset grid slots. */
function getMasonrySlot(index: number, total: number): {
  colClass: string
  aspectClass: string
  plateLabel: string
} {
  if (total <= 2) {
    // Cyber mode shows 2 non-maritime plates in staggered asymmetrical alignment
    return index === 0
      ? {
          colClass: 'md:col-span-8 md:col-start-1',
          aspectClass: 'aspect-[4/3]',
          plateLabel: 'Offset Wide',
        }
      : {
          colClass: 'md:col-span-7 md:col-start-6 md:mt-10',
          aspectClass: 'aspect-[16/9]',
          plateLabel: 'Offset Right',
        }
  }

  const pattern = index % 5
  switch (pattern) {
    case 0:
      return {
        colClass: 'md:col-span-7 md:col-start-1',
        aspectClass: 'aspect-[4/4]',
        plateLabel: 'Editorial Lead',
      }
    case 1:
      return {
        colClass: 'md:col-span-5 md:col-start-8 md:mt-24',
        aspectClass: 'aspect-[16/10]',
        plateLabel: 'Offset Margin',
      }
    case 2:
      return {
        // Full-bleed panoramic break across the content grid
        colClass: 'md:col-span-12 md:my-4 md:-mx-6 lg:-mx-10',
        aspectClass: 'aspect-[16/9] md:aspect-[21/10]',
        plateLabel: 'Full Bleed',
      }
    case 3:
      return {
        colClass: 'md:col-span-6 md:col-start-2',
        aspectClass: 'aspect-[4/3]',
        plateLabel: 'Indent Left',
      }
    default:
      return {
        colClass: 'md:col-span-5 md:col-start-8 md:mt-14',
        aspectClass: 'aspect-[16/9]',
        plateLabel: 'Staggered End',
      }
  }
}

export default function GalleryPage() {
  const { theme } = useTheme()
  const { isLowPower } = useDevice()
  // Preserve condition: Maritime-only photos hidden in Cyber mode
  const photos = allPhotos.filter((g) => !(theme === 'cyber' && g.maritimeOnly))
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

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
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-brass">
          05 // Photographic Archive
        </p>
        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-serif text-4xl font-semibold leading-[1.02] tracking-tight text-paper sm:text-6xl">
            Gallery
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-paper/60">
            {theme === 'maritime'
              ? 'Selected field dispatches, academy seamanship training, and institutional plates.'
              : 'Selected collegiate and leadership records curated for Cyber Security view.'}
          </p>
        </div>
      </header>

      {/* Broken Asymmetrical Masonry Grid */}
      {photos.length > 0 ? (
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-y-14">
          {photos.map((photo, idx) => {
            const slot = getMasonrySlot(idx, photos.length)
            return (
              <figure key={photo.src} className={`group relative ${slot.colClass}`}>
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Inspect ${photo.title}`}
                  className={`relative block w-full cursor-pointer overflow-hidden border border-[var(--border)] bg-[#060F1D] text-left transition-colors duration-300 group-hover:border-brass/65 ${slot.aspectClass}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover contrast-[1.05] saturate-[0.88] transition-all duration-500 ease-out group-hover:scale-[1.025] group-hover:brightness-[0.38]"
                  />

                  {/* Dark editorial veil + Brass-Gold hover caption overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#060F1D]/70 opacity-0 transition-opacity duration-300 md:group-hover:opacity-100"
                  />

                  <figcaption className="pointer-events-none absolute inset-0 hidden flex-col justify-between p-6 opacity-0 transition-opacity duration-300 md:flex md:group-hover:opacity-100 lg:p-8">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-brass">
                      <span>Plate {String(idx + 1).padStart(2, '0')}</span>
                      <span>{slot.plateLabel}</span>
                    </div>

                    <div className="border-t border-brass/45 pt-4">
                      <h2 className="font-serif text-2xl font-medium text-brass lg:text-3xl">
                        {photo.title}
                      </h2>
                      <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-brass/90">
                        {photo.caption}
                      </p>
                    </div>
                  </figcaption>
                </button>

                {/* Mobile & fallback discreet hairline metadata below photo */}
                <div className="mt-2.5 flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-2 md:hidden">
                  <div>
                    <h2 className="font-serif text-lg text-brass">{photo.title}</h2>
                    <p className="mt-0.5 text-xs text-paper/65">{photo.caption}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-paper/40">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </figure>
            )
          })}
        </div>
      ) : (
        <div className="border-y border-[var(--border)] py-12 font-serif text-xl italic text-paper/60">
          No photographic entries available for this mode.
        </div>
      )}

      {/* Minimalist Architectural Lightbox */}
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
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
                  Plate {String(activeIdx + 1).padStart(2, '0')} /{' '}
                  {String(photos.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="Close lightbox"
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70 hover:text-brass"
                >
                  <span>Close</span>
                  <X size={15} />
                </button>
              </div>

              {/* Image Viewport */}
              <div className="relative flex items-center justify-center bg-[#040914] p-3 sm:p-6">
                <img
                  src={current.src}
                  alt={current.title}
                  className="max-h-[62vh] w-auto max-w-full object-contain"
                />

                {photos.length > 1 && (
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

              {/* Caption Footer */}
              <div className="border-t border-[var(--border)] px-6 py-4">
                <h3 className="font-serif text-2xl text-brass">{current.title}</h3>
                <p className="mt-1 text-sm text-paper/75">{current.caption}</p>
              </div>
            </div>
          </div>
        ) : null,
        document.body,
      )}
    </motion.section>
  )
}
