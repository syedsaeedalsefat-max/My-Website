import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export const slideIn: Variants = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.46, ease: [0.22, 1, 0.36, 1] } },
}

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] } },
}

export default function Section({
  id,
  title,
  index,
  children,
}: {
  id: string
  title: string
  index: string
  children: ReactNode
}) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl overflow-x-clip px-4 py-14 sm:px-6 sm:py-24">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {/* Section header */}
        <motion.div variants={fadeUp} className="mb-10 sm:mb-14">
          <span className="text-xs font-semibold tracking-[0.18em] uppercase text-accent/70">
            {index}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-fg sm:text-5xl">
            {title}
          </h2>
          <span className="section-title-line" />
        </motion.div>

        {children}
      </motion.div>
    </section>
  )
}
