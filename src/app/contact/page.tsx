import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, QrCode, Check } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { profile } from '../../data/portfolioData'
import { sanitizeExternalUrl } from '../../utils/security'
import { useDevice } from '../../utils/useDevice'

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'needs_activation' | 'error'

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`

export default function ContactPage() {
  const { isLowPower } = useDevice()

  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [feedback, setFeedback] = useState('')
  const [openQr, setOpenQr] = useState<'email' | 'whatsapp' | null>(null)

  const emailUrl = sanitizeExternalUrl(`mailto:${profile.email}`)
  const whatsappUrl = sanitizeExternalUrl(
    `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`,
  )
  const linkedInUrl = profile.socials.linkedin
    ? sanitizeExternalUrl(profile.socials.linkedin)
    : `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(profile.name)}`

  const buildMailtoFallback = () => {
    const mailSubject = subject.trim() || `Message from ${name.trim() || 'Website Visitor'}`
    const mailBody = `${message.trim()}\n\n—\n${name.trim()}\n${senderEmail.trim()}`
    return sanitizeExternalUrl(
      `mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`,
    )
  }

  const buildWhatsappFallback = () => {
    const text = `Hi Syed Saeed Al Sefat,\n\nName: ${name.trim()}\nEmail: ${senderEmail.trim()}\n${subject.trim() ? `Subject: ${subject.trim()}\n` : ''}\n${message.trim()}`
    return sanitizeExternalUrl(
      `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`,
    )
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const cleanName = name.trim()
    const cleanEmail = senderEmail.trim()
    const cleanSubject = subject.trim()
    const cleanMessage = message.trim()

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setStatus('error')
      setFeedback('Please enter your name, email address, and message.')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setStatus('error')
      setFeedback('Please enter a valid email address so I can reply.')
      return
    }

    setStatus('submitting')
    setFeedback('')

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          _replyto: cleanEmail,
          _subject: cleanSubject || `Portfolio Message from ${cleanName}`,
          message: cleanMessage,
          _template: 'table',
          _captcha: 'false',
          _honey: honeypot,
        }),
      })

      const data = await response.json().catch(() => ({}))
      const ok = response.ok && (data.success === true || data.success === 'true')

      if (ok) {
        setStatus('success')
        setFeedback('Message delivered directly. Thank you — I will respond shortly.')
        setName('')
        setSenderEmail('')
        setSubject('')
        setMessage('')
        return
      }

      const rawMsg = String(data.message || '')
      if (rawMsg.toLowerCase().includes('activat')) {
        setStatus('needs_activation')
        setFeedback(
          'Activation confirmation was sent to ' +
            profile.email +
            '. Once confirmed in Gmail, all future messages arrive instantaneously.',
        )
        return
      }

      throw new Error(rawMsg || 'Unable to dispatch message right now.')
    } catch {
      setStatus('error')
      setFeedback(
        'Direct delivery was blocked by the browser or network. You can send via your email app or WhatsApp below.',
      )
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
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
          06 // Correspondence
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-paper sm:text-6xl">
          Let&rsquo;s Connect
        </h1>
      </header>

      {/* Main Asymmetrical Split: Direct Underline-Only Form (left) + Clickable Contact Lines (right) */}
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Underline-only Contact Form */}
        <div className="min-w-0 lg:col-span-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/65">
            Direct Message
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-7">
            {/* Hidden spam honeypot */}
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/75"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Capt. / Engr. / Your Name"
                className="mt-1 w-full scroll-mt-24 appearance-none rounded-none border-0 border-b border-paper/40 bg-transparent px-0 py-2.5 text-base text-paper placeholder:text-paper/40 focus:border-brass focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/75"
              >
                Return Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="name@domain.com"
                className="mt-1 w-full scroll-mt-24 appearance-none rounded-none border-0 border-b border-paper/40 bg-transparent px-0 py-2.5 text-base text-paper placeholder:text-paper/40 focus:border-brass focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/75"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Maritime operations, security inquiry, collaboration"
                className="mt-1 w-full scroll-mt-24 appearance-none rounded-none border-0 border-b border-paper/40 bg-transparent px-0 py-2.5 text-base text-paper placeholder:text-paper/40 focus:border-brass focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/75"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="mt-1 w-full scroll-mt-24 resize-none appearance-none rounded-none border-0 border-b border-paper/40 bg-transparent px-0 py-2.5 text-base text-paper placeholder:text-paper/40 focus:border-brass focus:outline-none transition-colors"
              />
            </div>

            {feedback && (
              <div
                role={status === 'error' ? 'alert' : 'status'}
                className="border-l-2 border-brass bg-[#060F1D]/70 px-4 py-3 font-mono text-xs leading-relaxed text-brass"
              >
                <p className="flex items-start gap-2">
                  {status === 'success' && <Check size={14} className="mt-0.5 shrink-0" />}
                  <span>{feedback}</span>
                </p>

                {(status === 'error' || status === 'needs_activation') && name && message && (
                  <div className="mt-3 flex flex-wrap gap-4 border-t border-brass/25 pt-2.5 text-[11px] uppercase tracking-[0.14em]">
                    <a
                      href={buildMailtoFallback()}
                      className="text-paper underline hover:text-brass"
                    >
                      Open in Mail App
                    </a>
                    <a
                      href={buildWhatsappFallback()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-paper underline hover:text-brass"
                    >
                      Send via WhatsApp
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="cursor-pointer border border-brass px-8 py-3 font-mono text-xs uppercase tracking-[0.22em] text-brass transition-colors hover:bg-brass hover:text-navy disabled:cursor-wait disabled:opacity-60"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>

        {/* Large Clickable Contact Details with Brass Hover */}
        <div className="min-w-0 lg:col-span-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/65">
            Channels
          </p>

          <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {/* Email — min-w-0 + break-all ensures long email never overflows/clips on right edge */}
            <div className="py-7">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60">
                  Electronic Mail
                </span>
                <button
                  type="button"
                  onClick={() => setOpenQr(openQr === 'email' ? null : 'email')}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/60 hover:text-brass"
                >
                  <QrCode size={12} />
                  <span>{openQr === 'email' ? 'Hide QR' : 'QR'}</span>
                </button>
              </div>
              <a
                href={emailUrl}
                className="group mt-2 flex w-full items-baseline justify-between gap-3 font-sans text-lg font-semibold tracking-tight text-paper transition-colors hover:text-brass sm:text-2xl xl:text-[1.6rem]"
              >
                <span className="min-w-0 break-all">{profile.email}</span>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-paper/45 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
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
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60">
                Professional Network
              </span>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 flex w-full items-baseline justify-between gap-3 font-sans text-2xl font-semibold tracking-tight text-paper transition-colors hover:text-brass sm:text-3xl xl:text-[2rem]"
              >
                <span className="min-w-0">LinkedIn</span>
                <ArrowUpRight
                  size={22}
                  className="shrink-0 text-paper/45 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                />
              </a>
              {!profile.socials.linkedin && (
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50">
                  Directory Lookup · {profile.name}
                </p>
              )}
            </div>

            {/* WhatsApp */}
            <div className="py-7">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60">
                  Direct Line // WhatsApp
                </span>
                <button
                  type="button"
                  onClick={() => setOpenQr(openQr === 'whatsapp' ? null : 'whatsapp')}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/60 hover:text-brass"
                >
                  <QrCode size={12} />
                  <span>{openQr === 'whatsapp' ? 'Hide QR' : 'QR'}</span>
                </button>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 flex w-full items-baseline justify-between gap-3 font-sans text-2xl font-semibold tracking-tight text-paper transition-colors hover:text-brass sm:text-3xl xl:text-[2rem]"
              >
                <span className="min-w-0 break-all">{profile.whatsapp}</span>
                <ArrowUpRight
                  size={22}
                  className="shrink-0 text-paper/45 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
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
