import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, QrCode } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { profile } from '../../data/portfolioData'
import { sanitizeExternalUrl } from '../../utils/security'
import { useDevice } from '../../utils/useDevice'

export default function ContactPage() {
  const { isLowPower } = useDevice()

  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [openQr, setOpenQr] = useState<'email' | 'whatsapp' | null>(null)

  const emailUrl = sanitizeExternalUrl(`mailto:${profile.email}`)
  const whatsappUrl = sanitizeExternalUrl(
    `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`,
  )
  const linkedInUrl = profile.socials.linkedin
    ? sanitizeExternalUrl(profile.socials.linkedin)
    : `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(profile.name)}`

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const cleanName = name.trim()
    const cleanEmail = senderEmail.trim()
    const cleanMessage = message.trim()

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setError('Please enter your name, email address, and message.')
      return
    }

    setError('')
    const mailSubject = subject.trim() || `Correspondence from ${cleanName}`
    const mailBody = `${cleanMessage}\n\n—\n${cleanName}\n${cleanEmail}`
    const composeUrl = sanitizeExternalUrl(
      `mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`,
    )

    setSubmitted(true)
    if (composeUrl !== '#') {
      window.location.href = composeUrl
    }
  }

  return (
    <motion.section
      initial={isLowPower ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-16"
    >
      {/* Minimalist Header */}
      <header className="border-b border-brass/50 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-brass">
          06 // Correspondence
        </p>
        <h1 className="mt-4 font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-paper sm:text-7xl">
          Let&rsquo;s Connect
        </h1>
      </header>

      {/* Main Asymmetrical Split: Underline-Only Form (left) + Clickable Contact Lines (right) */}
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Underline-only Contact Form */}
        <div className="lg:col-span-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/45">
            Direct Dispatch
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-7">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/55"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Capt. / Engr. / Name"
                className="mt-1 w-full appearance-none rounded-none border-0 border-b border-paper/25 bg-transparent px-0 py-2.5 text-base text-paper placeholder:text-paper/25 focus:border-brass focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/55"
              >
                Return Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="name@domain.com"
                className="mt-1 w-full appearance-none rounded-none border-0 border-b border-paper/25 bg-transparent px-0 py-2.5 text-base text-paper placeholder:text-paper/25 focus:border-brass focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/55"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Maritime operations, security consultation, inquiry"
                className="mt-1 w-full appearance-none rounded-none border-0 border-b border-paper/25 bg-transparent px-0 py-2.5 text-base text-paper placeholder:text-paper/25 focus:border-brass focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/55"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your note here..."
                className="mt-1 w-full resize-none appearance-none rounded-none border-0 border-b border-paper/25 bg-transparent px-0 py-2.5 text-base text-paper placeholder:text-paper/25 focus:border-brass focus:outline-none transition-colors"
              />
            </div>

            {error && (
              <p role="alert" className="font-mono text-xs text-brass">
                {error}
              </p>
            )}

            {submitted && (
              <p className="border-l border-brass pl-3 font-mono text-xs leading-relaxed text-brass">
                Mail draft prepared in your default client — or write directly to{' '}
                {profile.email}.
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="cursor-pointer border border-brass px-8 py-3 font-mono text-xs uppercase tracking-[0.22em] text-brass transition-colors hover:bg-brass hover:text-navy"
              >
                Send Dispatch
              </button>
            </div>
          </form>
        </div>

        {/* Large Clickable Contact Details with Brass Hover */}
        <div className="lg:col-span-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/45">
            Channels
          </p>

          <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {/* Email */}
            <div className="py-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
                  Electronic Mail
                </span>
                <button
                  type="button"
                  onClick={() => setOpenQr(openQr === 'email' ? null : 'email')}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55 hover:text-brass"
                >
                  <QrCode size={12} />
                  <span>{openQr === 'email' ? 'Hide QR' : 'QR'}</span>
                </button>
              </div>
              <a
                href={emailUrl}
                className="group mt-2 flex items-baseline justify-between gap-3 break-all font-serif text-2xl font-medium text-paper transition-colors hover:text-brass sm:text-3xl"
              >
                <span>{profile.email}</span>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-paper/35 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                />
              </a>
              {openQr === 'email' && (
                <div className="mt-4 inline-block border border-brass/50 bg-[#F4F4F0] p-2.5">
                  <QRCodeSVG value={emailUrl} size={96} level="M" />
                </div>
              )}
            </div>

            {/* LinkedIn */}
            <div className="py-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
                Professional Network
              </span>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 flex items-baseline justify-between gap-3 font-serif text-3xl font-medium text-paper transition-colors hover:text-brass sm:text-4xl"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  size={22}
                  className="shrink-0 text-paper/35 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                />
              </a>
              {!profile.socials.linkedin && (
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/40">
                  Directory Lookup · {profile.name}
                </p>
              )}
            </div>

            {/* WhatsApp */}
            <div className="py-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
                  Direct Line // WhatsApp
                </span>
                <button
                  type="button"
                  onClick={() => setOpenQr(openQr === 'whatsapp' ? null : 'whatsapp')}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55 hover:text-brass"
                >
                  <QrCode size={12} />
                  <span>{openQr === 'whatsapp' ? 'Hide QR' : 'QR'}</span>
                </button>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 flex items-baseline justify-between gap-3 font-serif text-3xl font-medium text-paper transition-colors hover:text-brass sm:text-4xl"
              >
                <span>{profile.whatsapp}</span>
                <ArrowUpRight
                  size={22}
                  className="shrink-0 text-paper/35 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                />
              </a>
              {openQr === 'whatsapp' && (
                <div className="mt-4 inline-block border border-brass/50 bg-[#F4F4F0] p-2.5">
                  <QRCodeSVG value={whatsappUrl} size={96} level="M" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
