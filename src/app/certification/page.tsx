import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { Award, ChevronLeft, ChevronRight, Expand, ShieldCheck, X } from 'lucide-react'
import { certifications, type CertificationItem } from '../../data/portfolioData'
import { useDevice } from '../../utils/useDevice'

type TrackFilter = 'all' | 'cpd' | 'coursework'

export default function CertificationPage() {
  const { isLowPower, canHover, isMobile } = useDevice()
  const [filter, setFilter] = useState<TrackFilter>('all')
  const [activeId, setActiveId] = useState<string | null>(null)
  const touchStartX = useRef<number | null>(null)

  const filteredCerts = useMemo(() => {
    if (filter === 'all') return certifications
    return certifications.filter((c) => c.track === filter)
  }, [filter])

  const activeIdx = useMemo(() => {
    if (!activeId) return -1
    return filteredCerts.findIndex((c) => c.id === activeId)
  }, [activeId, filteredCerts])

  const current: CertificationItem | null =
    activeIdx >= 0 ? filteredCerts[activeIdx] : null

  const stepCert = (nextIdx: number) => {
    if (!filteredCerts.length) return
    const wrapped = (nextIdx + filteredCerts.length) % filteredCerts.length
    setActiveId(filteredCerts[wrapped].id)
  }

  useEffect(() => {
    if (!current) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveId(null)
      if (e.key === 'ArrowRight') stepCert(activeIdx + 1)
      if (e.key === 'ArrowLeft') stepCert(activeIdx - 1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [current, activeIdx, filteredCerts.length])

  const featuredCpd = useMemo(
    () => (filter === 'coursework' ? undefined : filteredCerts.find((c) => c.track === 'cpd')),
    [filter, filteredCerts],
  )

  const courseworkList = useMemo(
    () => (filter === 'cpd' ? [] : filteredCerts.filter((c) => c.track === 'coursework')),
    [filter, filteredCerts],
  )

  const plateNumberById = useMemo(() => {
    const map = new Map<string, string>()
    certifications.forEach((cert, i) => {
      map.set(cert.id, String(i + 1).padStart(2, '0'))
    })
    return map
  }, [])

  const filterTabs: { id: TrackFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Credentials', count: certifications.length },
    {
      id: 'cpd',
      label: 'CPD Accredited',
      count: certifications.filter((c) => c.track === 'cpd').length,
    },
    {
      id: 'coursework',
      label: 'MuktoPaath · 10MS',
      count: certifications.filter((c) => c.track === 'coursework').length,
    },
  ]

  return (
    <motion.section
      initial={isLowPower ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-10 sm:space-y-12"
    >
      {/* Editorial Header */}
      <header className="border-b border-brass/50 pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
          05 // Verified Credentials
        </p>
        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-paper sm:text-5xl lg:text-6xl">
            Certification
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-paper/65">
            Accredited professional development and verified online coursework covering leadership
            discipline, structured communication, and workplace mental resilience.
          </p>
        </div>
      </header>

      {/* Executive Summary Ledger & Interactive Filter Strip */}
      <div className="grid grid-cols-1 divide-y divide-[var(--border)] border border-[var(--border)] bg-[#060F1D]/85 md:grid-cols-12 md:divide-x md:divide-y-0">
        <div className="flex items-center justify-between gap-4 px-5 py-4 md:col-span-3 md:flex-col md:items-start md:justify-center md:gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
            Registry Total
          </span>
          <span className="font-serif text-2xl font-semibold text-brass sm:text-3xl">
            {String(certifications.length).padStart(2, '0')} Certificates
          </span>
        </div>

        <div className="flex flex-col justify-center gap-1 px-5 py-4 md:col-span-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
            Issuing Authorities
          </span>
          <span className="text-sm font-medium text-paper/85">
            Alison (CPD Service) · Robi 10 Minute School / MuktoPaath
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter certifications"
          className="flex flex-wrap items-center gap-2 px-5 py-4 md:col-span-5 md:justify-end"
        >
          {filterTabs.map((tab) => {
            const selected = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  selected
                    ? 'border-brass bg-brass/15 font-semibold text-brass'
                    : `border-[var(--border)] text-paper/65 ${
                        canHover ? 'hover:border-brass/60 hover:text-paper' : 'active:border-brass/60'
                      }`
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            )
          })}
        </div>
      </div>

      {/* ── FEATURED CPD ACCREDITATION SPREAD ── */}
      {featuredCpd && (
        <article className="group border border-brass/50 bg-[#060F1D]/90">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 7 cols: Archival Mat Frame */}
            <button
              type="button"
              onClick={() => setActiveId(featuredCpd.id)}
              aria-label={`Inspect ${featuredCpd.title}`}
              className={`relative block w-full cursor-pointer overflow-hidden border-b border-[var(--border)] bg-[#040914] p-3 text-left sm:p-5 lg:col-span-7 lg:border-b-0 lg:border-r ${
                canHover ? 'group-hover:border-brass/60' : ''
              }`}
            >
              <div className="relative aspect-[1.48/1] w-full overflow-hidden border border-[var(--border)] bg-[#F7F7F4] p-1.5">
                <img
                  src={featuredCpd.src}
                  alt={featuredCpd.title}
                  loading="lazy"
                  className={`h-full w-full object-contain transition-transform duration-500 ease-out ${
                    canHover ? 'group-hover:scale-[1.015]' : 'active:scale-[0.99]'
                  }`}
                />

                {canHover && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#040914]/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <span className="inline-flex items-center gap-2 border border-brass bg-[#0A192F]/95 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
                      <Expand size={13} />
                      Inspect Certificate
                    </span>
                  </div>
                )}
              </div>
            </button>

            {/* Right 5 cols: Executive Dossier */}
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                    <ShieldCheck size={14} />
                    Plate {plateNumberById.get(featuredCpd.id)} · CPD Certified
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">
                    {featuredCpd.date}
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-semibold leading-snug text-paper sm:text-3xl">
                  {featuredCpd.title}
                </h2>

                <p className="text-sm leading-relaxed text-paper/75">
                  {featuredCpd.caption}
                </p>

                <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)] text-xs">
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="font-mono uppercase tracking-[0.16em] text-paper/45">
                      Issuer
                    </dt>
                    <dd className="text-right font-medium text-paper/90">
                      {featuredCpd.issuer}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="font-mono uppercase tracking-[0.16em] text-paper/45">
                      Accreditation
                    </dt>
                    <dd className="text-right font-medium text-brass/95">
                      {featuredCpd.platform}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="font-mono uppercase tracking-[0.16em] text-paper/45">
                      Focus Area
                    </dt>
                    <dd className="text-right font-medium text-paper/85">
                      {featuredCpd.category}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/50">
                  Archival Plate
                </span>
                <button
                  type="button"
                  onClick={() => setActiveId(featuredCpd.id)}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 border border-brass/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-brass transition-colors ${
                    canHover
                      ? 'hover:bg-brass hover:text-[#0A192F]'
                      : 'active:bg-brass active:text-[#0A192F]'
                  }`}
                >
                  <Expand size={13} />
                  <span>Full View</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* ── FOUNDATIONAL COURSEWORK TRIPTYCH ── */}
      {courseworkList.length > 0 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--border)] pb-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
              <Award size={14} />
              <span>Leadership &amp; Professional Readiness</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/50">
              Robi 10 Minute School · MuktoPaath (a2i)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
            {courseworkList.map((cert) => {
              const plateNo = plateNumberById.get(cert.id) ?? '00'
              return (
                <article
                  key={cert.id}
                  className={`group flex flex-col justify-between border border-[var(--border)] bg-[#060F1D]/85 transition-colors duration-300 ${
                    canHover ? 'hover:border-brass/65' : ''
                  }`}
                >
                  <div>
                    {/* Top Metadata Header */}
                    <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                        Plate {plateNo}
                      </span>
                      <span className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55">
                        {cert.category}
                      </span>
                    </div>

                    {/* Crisp Archival Certificate Mat */}
                    <button
                      type="button"
                      onClick={() => setActiveId(cert.id)}
                      aria-label={`Inspect ${cert.title}`}
                      className="relative block w-full cursor-pointer border-b border-[var(--border)] bg-[#040914] p-2.5 text-left"
                    >
                      <div className="relative aspect-[1.45/1] w-full overflow-hidden border border-[var(--border)] bg-[#F7F7F4] p-1">
                        <img
                          src={cert.src}
                          alt={cert.title}
                          loading="lazy"
                          className={`h-full w-full object-contain transition-transform duration-500 ease-out ${
                            canHover ? 'group-hover:scale-[1.02]' : 'active:scale-[0.99]'
                          }`}
                        />

                        {canHover && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#040914]/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          >
                            <span className="inline-flex items-center gap-1.5 border border-brass bg-[#0A192F]/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                              <Expand size={12} />
                              Inspect
                            </span>
                          </div>
                        )}
                      </div>
                    </button>

                    {/* Title & Suitable Caption */}
                    <div className="p-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass/85">
                        {cert.issuer}
                      </p>
                      <h3
                        className={`mt-1.5 font-serif text-xl font-semibold leading-snug text-paper transition-colors sm:text-2xl ${
                          canHover ? 'group-hover:text-brass' : ''
                        }`}
                      >
                        {cert.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-paper/70">
                        {cert.caption}
                      </p>
                    </div>
                  </div>

                  {/* Verification Footer Strip */}
                  <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-3">
                    <span className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-paper/55">
                      {cert.credentialId ? `ID · ${cert.credentialId}` : cert.platform}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveId(cert.id)}
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-brass transition-colors ${
                        canHover ? 'hover:text-paper' : 'active:text-paper'
                      }`}
                    >
                      <span>View</span>
                      <Expand size={11} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}

      {/* Archival Certificate Lightbox Modal (Touch-swipe + Keyboard Ready) */}
      {createPortal(
        current ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            onClick={() => setActiveId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040914]/95 p-3 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col border border-brass/50 bg-[#0A192F]"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 sm:px-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
                  Certificate {String(activeIdx + 1).padStart(2, '0')} /{' '}
                  {String(filteredCerts.length).padStart(2, '0')} · {current.issuer}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  aria-label="Close certificate lightbox"
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/80 hover:text-brass"
                >
                  <span>Close</span>
                  <X size={16} />
                </button>
              </div>

              {/* Uncropped Document Viewport */}
              <div
                className="relative flex touch-pan-y items-center justify-center bg-[#040914] p-3 sm:p-6"
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null || filteredCerts.length <= 1) return
                  const endX = e.changedTouches[0]?.clientX
                  const startX = touchStartX.current
                  touchStartX.current = null
                  if (typeof endX !== 'number') return
                  const dx = endX - startX
                  if (Math.abs(dx) > 40) {
                    stepCert(dx < 0 ? activeIdx + 1 : activeIdx - 1)
                  }
                }}
              >
                <div className="border border-[var(--border)] bg-[#F7F7F4] p-1 sm:p-1.5">
                  <img
                    src={current.src}
                    alt={current.title}
                    className="max-h-[58vh] w-auto max-w-full object-contain sm:max-h-[64vh]"
                  />
                </div>

                {filteredCerts.length > 1 && canHover && !isMobile && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepCert(activeIdx - 1)}
                      aria-label="Previous certificate"
                      className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer border border-[var(--border)] bg-[#0A192F] p-2.5 text-paper transition-colors hover:border-brass hover:text-brass"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepCert(activeIdx + 1)}
                      aria-label="Next certificate"
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border border-[var(--border)] bg-[#0A192F] p-2.5 text-paper transition-colors hover:border-brass hover:text-brass"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Details & Touch Stepper */}
              <div className="flex flex-col gap-4 border-t border-[var(--border)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-serif text-xl text-brass sm:text-2xl">{current.title}</h3>
                    {current.date && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
                        · {current.date}
                      </span>
                    )}
                    {current.credentialId && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/60">
                        · ID {current.credentialId}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-paper/75">{current.caption}</p>
                </div>

                {filteredCerts.length > 1 && (!canHover || isMobile) && (
                  <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[var(--border)] pt-3 sm:border-t-0 sm:pt-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">
                      Swipe or tap
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => stepCert(activeIdx - 1)}
                        aria-label="Previous certificate"
                        className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[var(--border)] bg-[#0A192F] text-paper transition-colors active:border-brass active:text-brass"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepCert(activeIdx + 1)}
                        aria-label="Next certificate"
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
