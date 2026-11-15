import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, MessageCircle, ArrowUpRight } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import Section, { slideIn } from './Section'
import { profile } from '../data/portfolioData'
import { sanitizeExternalUrl } from '../utils/security'

export default function Footer() {
  const emailUrl = sanitizeExternalUrl(`mailto:${profile.email}`)
  const whatsappUrl = sanitizeExternalUrl(`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`)

  const socials = [
    { href: profile.socials.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: profile.socials.github, icon: Github, label: 'GitHub' },
  ].filter((l) => l.href)

  return (
    <>
      <Section id="contact" title="Get in Touch" index="06">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Email + QR Card */}
          <motion.a
            variants={slideIn}
            href={emailUrl}
            whileHover={{ y: -5, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="glass-card contact-card flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-7"
          >
            <div className="flex min-w-0 items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Mail size={22} />
              </span>
              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent2">
                  Email
                </span>
                <div className="mt-1 break-all text-base font-bold text-fg sm:text-lg">
                  {profile.email}
                </div>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                  Click or scan to write <ArrowUpRight size={13} />
                </p>
              </div>
            </div>
            <div className="self-end rounded-xl bg-white p-2.5 shadow-md sm:self-auto">
              <QRCodeSVG value={emailUrl} size={72} level="M" />
            </div>
          </motion.a>

          {/* WhatsApp + QR Card */}
          <motion.a
            variants={slideIn}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="glass-card contact-card flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-7"
          >
            <div className="flex min-w-0 items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <MessageCircle size={22} />
              </span>
              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent2">
                  WhatsApp
                </span>
                <div className="mt-1 text-base font-bold text-fg sm:text-xl">
                  {profile.whatsapp}
                </div>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                  Direct instant chat <ArrowUpRight size={13} />
                </p>
              </div>
            </div>
            <div className="self-end rounded-xl bg-white p-2.5 shadow-md sm:self-auto">
              <QRCodeSVG value={whatsappUrl} size={72} level="M" />
            </div>
          </motion.a>
        </div>

        {/* Social Links Row */}
        {socials.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {socials.map(({ href, icon: Icon, label }) => (
              <motion.a
                key={label}
                variants={slideIn}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="glass-card flex items-center gap-3 px-5 py-3 text-sm font-semibold text-fg hover:text-accent transition"
              >
                <Icon size={18} className="text-accent" />
                <span>{label}</span>
                <ArrowUpRight size={14} className="text-muted" />
              </motion.a>
            ))}
          </div>
        )}
      </Section>

      <footer className="border-t border-line/60 px-5 py-8 text-center text-xs text-muted">
        <p>© {new Date().getFullYear()} {profile.name} · All rights reserved.</p>
      </footer>
    </>
  )
}
