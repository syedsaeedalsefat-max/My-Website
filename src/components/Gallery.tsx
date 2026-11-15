import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import Section, { slideIn } from './Section'
import { gallery as allPhotos } from '../data/portfolioData'
import { useTheme } from '../context/ThemeContext'
import { useDevice } from '../utils/useDevice'

const SLIDE_INTERVAL_MS = 4500

export default function Gallery() {
  const { theme } = useTheme()
  const { isMobile } = useDevice()
  // Maritime-only photos hidden in Cyber mode
  const gallery = allPhotos.filter((g) => !(theme === 'cyber' && g.maritimeOnly))
  const [slideIdx, setSlideIdx] = useState(0)
  const [active, setActive] = useState<number | null>(null)
  const [hit, setHit] = useState(0)

  // Preload all gallery images
  useEffect(() => {
    allPhotos.forEach((p) => {
      const img = new Image()
      img.src = p.src
    })
  }, [])

  // Reset on mode switch
  useEffect(() => {
    setSlideIdx(0)
    setActive(null)
  }, [theme])

  // Auto-advance
  useEffect(() => {
    if (active !== null || gallery.length <= 1) return
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % gallery.length)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [active, gallery.length])

  const go = (i: number) => {
    setActive((i + gallery.length) % gallery.length)
    setHit((h) => h + 1)
  }

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') go(active + 1)
      if (e.key === 'ArrowLeft') go(active - 1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  if (!gallery.length) return null
  const safeSlideIdx = slideIdx % gallery.length
  const showcase = gallery[safeSlideIdx]
  const current = active !== null ? gallery[active] : null

  return (
    <Section id="gallery" title="Gallery" index="04">
      <motion.div variants={slideIn} className="mx-auto flex w-full flex-col items-center">
        {/* Showcase stage — fixed height so sections below never jump */}
        <motion.button
          type="button"
          onClick={() => go(safeSlideIdx)}
          whileHover={isMobile ? undefined : { scale: 1.005 }}
          whileTap={{ scale: 0.998 }}
          className="glass-card group relative block h-[300px] w-full max-w-4xl cursor-pointer overflow-hidden bg-black text-left sm:h-[440px] md:h-[520px]"
          style={{ boxShadow: '0 0 40px -12px var(--glow)' }}
        >
          {/* Countdown bar */}
          <motion.div
            key={`bar-${safeSlideIdx}-${active === null}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: active === null ? 1 : 0 }}
            transition={{ duration: SLIDE_INTERVAL_MS / 1000, ease: 'linear' }}
            className="absolute inset-x-0 top-0 z-30 h-[3px] origin-left"
            style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent2))' }}
          />

          <AnimatePresence initial={false}>
            <motion.div
              key={showcase.src}
              initial={isMobile ? { opacity: 0, x: 20 } : { opacity: 0, x: 40, scale: 1.02 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={isMobile ? { opacity: 0, x: -20 } : { opacity: 0, x: -40, scale: 0.98 }}
              transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center bg-black"
            >
              {/* Blurred ambient backdrop */}
              <img
                src={showcase.src}
                alt=""
                aria-hidden
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
              />
              <img
                src={showcase.src}
                alt={showcase.title}
                className="relative z-10 block h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.025]"
              />

              {/* Caption overlay */}
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 sm:p-6">
                <p className="text-xs font-semibold tracking-widest uppercase text-accent/80">
                  {String(safeSlideIdx + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                </p>
                <h3 className="mt-1 text-lg font-bold text-white sm:text-2xl">{showcase.title}</h3>
                <p className="mt-0.5 text-sm text-white/70">{showcase.caption}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.button>

        {/* Dot indicators */}
        <div className="mt-4 flex items-center gap-1.5">
          {gallery.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSlideIdx(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === safeSlideIdx
                  ? 'w-8 bg-accent'
                  : 'w-2.5 bg-muted/30 hover:bg-muted/60'
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* Lightbox portal */}
      {createPortal(
        <AnimatePresence>
          {current && active !== null && (
            <motion.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
            >
              <motion.div
                layout
                key={`card-${hit}`}
                initial={{ scale: 0.5, opacity: 0, y: 24 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.7, opacity: 0, transition: { duration: 0.18 } }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="glass-card relative inline-flex max-h-[92vh] max-w-4xl flex-col overflow-hidden bg-surface"
                style={{ boxShadow: '0 0 60px -12px var(--glow)' }}
              >
                <div className="flex items-center justify-center bg-black">
                  <img
                    src={current.src}
                    alt={current.title}
                    className="block max-h-[60vh] w-auto max-w-full object-contain"
                  />
                </div>

                {/* Info + thumbnails */}
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-bold text-fg sm:text-2xl">{current.title}</h3>
                    <span className="text-sm font-mono text-accent2">
                      {String(active + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{current.caption}</p>

                  {/* Thumbnail strip */}
                  <div className="mt-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {gallery.map((item, idx) => (
                      <motion.button
                        key={item.src}
                        type="button"
                        onClick={() => go(idx)}
                        whileHover={{ y: -3, scale: 1.05 }}
                        whileTap={{ scale: 0.93 }}
                        className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-black transition sm:h-16 sm:w-28 ${
                          idx === active
                            ? 'border-accent shadow-[0_0_12px_-2px_var(--glow)]'
                            : 'border-transparent opacity-55 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.title}
                          className="h-full w-full object-contain"
                        />
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Controls */}
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white hover:bg-accent hover:text-bg transition"
                >
                  <X size={18} />
                </button>
                <button
                  onClick={() => go(active - 1)}
                  aria-label="Previous"
                  className="absolute left-2 top-[28%] rounded-full bg-black/60 p-2 text-white hover:bg-accent hover:text-bg transition"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={() => go(active + 1)}
                  aria-label="Next"
                  className="absolute right-2 top-[28%] rounded-full bg-black/60 p-2 text-white hover:bg-accent hover:text-bg transition"
                >
                  <ChevronRight size={22} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </Section>
  )
}
