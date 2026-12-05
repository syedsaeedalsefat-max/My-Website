import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import {
  profile,
  identities,
  profileEducation,
  academics,
  stats,
  skills,
} from '../../data/portfolioData'
import { useDevice } from '../../utils/useDevice'

export default function ProfilePage() {
  const { theme } = useTheme()
  const { isLowPower } = useDevice()

  const activeEducation = profileEducation[theme]
  const visibleSkillGroups = (
    [
      { key: 'maritime', label: 'Maritime' },
      { key: 'cyber', label: 'Cyber & Systems' },
      { key: 'soft', label: 'Leadership' },
    ] as const
  ).filter((g) => skills[g.key].length > 0)

  const quickFacts = [
    { label: 'Appointment', value: profile.taglines[theme] },
    { label: 'Organisation', value: profile.logos[theme].alt },
    {
      label: 'Current Track',
      value: activeEducation[0]?.degree ?? identities[theme].headline,
    },
    ...stats.map((s) => ({ label: s.label, value: s.value })),
  ]

  // Paragraph 2 synthesizes verified background directly from portfolioData records
  const secondParagraph =
    theme === 'maritime'
      ? `Currently reading for the ${academics[0].degree} at ${academics[0].institution} (${academics[0].years}), while pursuing the ${academics[1].degree} with ${academics[1].institution}. Grounded by a ${academics[2].result} result in the ${academics[2].degree} at ${academics[2].institution} and ${academics[3].result} in ${academics[3].degree}.`
      : `Trained in naval discipline through the ${academics[0].degree} at ${academics[0].institution}, applying structured watchkeeping habits directly to defensive infrastructure and ${academics[1].degree} coursework. Academic foundations include consecutive ${academics[2].result} distinctions at ${academics[2].institution} and ${academics[3].institution}.`

  return (
    <motion.article
      initial={isLowPower ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-12"
    >
      {/* Magazine Masthead Header */}
      <header className="border-b border-brass/50 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-brass">
          02 // Editorial Profile
        </p>
        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-serif text-4xl font-semibold leading-[1.02] tracking-tight text-paper sm:text-6xl">
            {profile.name}
          </h1>
          <p className="font-serif text-lg italic text-brass md:text-right">
            {identities[theme].label} — {profile.taglines[theme]}
          </p>
        </div>
      </header>

      {/* 2-Column Editorial Magazine Spread */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN: Large Portrait Plate + Credential Note */}
        <div className="lg:col-span-5">
          <div className="border border-[var(--border)] bg-[#060F1D]">
            <div className="h-px w-full bg-brass/60" aria-hidden="true" />
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#060F1D]">
              <img
                src={profile.profileImages[theme]}
                alt={profile.name}
                className="h-full w-full object-cover object-top contrast-[1.14] saturate-[0.82] brightness-[0.95]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6, 15, 29, 0) 0%, #060F1D 100%)',
                }}
              />
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60">
              <span>{profile.logos[theme].alt}</span>
              <span className="text-brass">Plate 02</span>
            </div>
          </div>

          {/* Current Track Credentials Table beneath portrait */}
          <div className="mt-8 border-t border-brass/35 pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brass">
              Active Formation
            </p>
            <div className="mt-3 divide-y divide-[var(--border)] border-b border-[var(--border)]">
              {activeEducation.map((item) => (
                <div key={item.degree} className="py-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-serif text-lg font-medium text-paper">
                      {item.degree}
                    </h2>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-brass">
                      {item.years}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-paper/65">{item.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Drop-Cap Biography + Gold Paragraph Dividers + Quick Facts Sidebar */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            {/* Editorial Narrative Column */}
            <div className="md:col-span-8">
              {/* Paragraph 1 with Serif Drop-Cap */}
              <p className="text-base leading-[1.85] text-paper/90 sm:text-[1.0625rem] first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:font-serif first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-brass">
                {profile.bios[theme]}
              </p>

              {/* Thin gold/brass border between paragraphs */}
              <div className="my-7 h-px w-full bg-brass/40" aria-hidden="true" />

              {/* Paragraph 2 */}
              <p className="text-sm leading-[1.85] text-paper/75 sm:text-base">
                {secondParagraph}
              </p>

              {/* Thin gold/brass border between paragraphs */}
              <div className="my-7 h-px w-full bg-brass/40" aria-hidden="true" />

              {/* Editorial Callout & Cross-Link */}
              <div className="space-y-4">
                <blockquote className="font-serif text-xl italic leading-relaxed text-brass/95">
                  “{identities[theme].description}”
                </blockquote>
                <div className="pt-2 flex flex-wrap gap-6">
                  <Link
                    to="/academics"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-paper/80 transition-colors hover:text-brass"
                  >
                    <span>Academic Record</span>
                    <ArrowRight size={13} className="text-brass" />
                  </Link>
                  <Link
                    to="/achievements"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-paper/80 transition-colors hover:text-brass"
                  >
                    <span>Milestones</span>
                    <ArrowRight size={13} className="text-brass" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Small Sidebar: Quick Facts */}
            <aside
              aria-label="Quick Facts"
              className="border-t border-brass/40 pt-6 md:col-span-4 md:border-l md:border-t-0 md:border-brass/30 md:pl-6 md:pt-0"
            >
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-brass">
                Quick Facts
              </h2>

              <dl className="mt-5 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="py-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-serif text-base text-paper">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {visibleSkillGroups.length > 0 && (
                <div className="mt-6 space-y-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                    Competencies
                  </p>
                  {visibleSkillGroups.map((group) => (
                    <div key={group.key}>
                      <p className="text-xs font-medium text-paper/80">{group.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-paper/55">
                        {skills[group.key].join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
