'use client'

import { motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { useSmoothScroll } from './smooth-scroll'

const EASE = [0.22, 1, 0.36, 1] as const

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
      <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" />
    </svg>
  )
}

export function Contact() {
  const { scrollTo } = useSmoothScroll()
  const links = [
    { label: 'LinkedIn', href: profile.links.linkedin, icon: <LinkedInMark /> },
    { label: 'GitHub', href: profile.links.github, icon: <GitHubMark /> },
  ]

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="relative isolate overflow-hidden border-t border-border py-28 md:py-40"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,oklch(0.64_0.2_258/0.25),transparent_60%)]"
        />
        <div className="gutter mx-auto flex max-w-screen-2xl flex-col items-center text-center">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-cyan">Contact</p>
          <h2
            id="contact-title"
            className="font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] font-bold tracking-[-0.03em] text-balance"
          >
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE }}
              >
                {"Let's Create"}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-outline"
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE, delay: 0.1 }}
              >
                Something Meaningful.
              </motion.span>
            </span>
          </h2>
          <p className="mt-8 max-w-xl leading-relaxed text-muted-foreground text-pretty">
            Open to opportunities in digital marketing, creative content, web projects and technology roles. The best
            way to reach me is through LinkedIn.
          </p>

          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group glass inline-flex h-14 items-center gap-3 rounded-full px-6 text-sm font-medium transition-colors hover:border-cyan"
                >
                  {link.icon}
                  {link.label}
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="gutter mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-4 py-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Bilal Ahmad Dar</p>
          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="size-4" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </>
  )
}
