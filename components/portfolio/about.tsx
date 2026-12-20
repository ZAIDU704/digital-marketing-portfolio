'use client'

import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { background } from '@/lib/portfolio-data'

const EASE = [0.22, 1, 0.36, 1] as const

function Column({ title, items, delay }: { title: string; items: { title: string; note: string }[]; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      <h3 className="mb-5 text-xs uppercase tracking-[0.3em] text-cyan">{title}</h3>
      <ul className="flex flex-col">
        {items.map((item) => (
          <li key={item.title} className="flex flex-col gap-1 border-t border-border py-4">
            <span className="font-display text-lg font-medium">{item.title}</span>
            <span className="text-sm leading-relaxed text-muted-foreground">{item.note}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative border-t border-border py-24 md:py-32">
      <div className="gutter mx-auto max-w-screen-2xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">About</p>
            <h2
              id="about-title"
              className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance md:text-6xl"
            >
              A creative mind with a <span className="text-cyan">technical</span> foundation.
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex flex-col gap-6 lg:col-span-5 lg:pt-10"
          >
            <p className="leading-relaxed text-muted-foreground text-pretty">
              {"I'm"} Bilal Ahmad Dar, a computer applications graduate who moves comfortably between creative and
              technical work. I design visuals, edit videos, run social and ad campaigns, build websites and keep
              systems running — and I keep learning new tools, especially in security and AI.
            </p>
            <div className="glass flex items-center gap-4 rounded-2xl p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <GraduationCap className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display font-semibold">{background.education.degree}</p>
                <p className="text-sm text-muted-foreground">{background.education.institution}</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          <Column title="Practical Experience" items={background.practical} delay={0} />
          <Column title="Demonstrated Skills" items={background.demonstrated} delay={0.1} />
          <Column title="Foundational Knowledge" items={background.foundational} delay={0.2} />
        </div>
      </div>
    </section>
  )
}
