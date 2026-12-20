'use client'

import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRef } from 'react'
import { useFinePointer, useIsMobile, usePrefersReducedMotion } from '@/hooks/use-media'
import { profile } from '@/lib/portfolio-data'
import { useSmoothScroll } from './smooth-scroll'

// Three.js only loads on the client, after first paint
const HeroScene = dynamic(() => import('./hero-scene'), { ssr: false })

const EASE = [0.22, 1, 0.36, 1] as const
const INTRO_DELAY = 1.1 // starts as the loader wipes away

function RevealLine({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollTo } = useSmoothScroll()
  const finePointer = useFinePointer()
  const reducedMotion = usePrefersReducedMotion()
  const isMobile = useIsMobile()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const portraitX = useTransform(sx, (v) => v * 18)
  const portraitY = useTransform(sy, (v) => v * 12)
  const rotateY = useTransform(sx, (v) => v * 5)
  const rotateX = useTransform(sy, (v) => v * -4)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const onPointerMove = (e: React.PointerEvent) => {
    if (!finePointer || reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1)
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1)
  }

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onPointerMove}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-16"
    >
      <div className="grid-lines pointer-events-none absolute inset-0 -z-20 opacity-60 mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="gutter mx-auto grid w-full max-w-screen-2xl items-center gap-10 py-10 lg:grid-cols-12 lg:gap-6"
      >
        {/* Copy */}
        <div className="relative z-10 order-2 lg:order-1 lg:col-span-6 xl:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: INTRO_DELAY }}
            className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-cyan"
          >
            <span className="h-px w-8 bg-cyan" aria-hidden="true" />
            Portfolio — Kashmir, India
          </motion.p>

          <h1
            id="hero-title"
            className="font-display text-[clamp(3.25rem,10vw,8.5rem)] font-bold leading-[0.88] tracking-[-0.04em] text-balance"
          >
            <RevealLine delay={INTRO_DELAY + 0.05}>Bilal</RevealLine>
            <RevealLine delay={INTRO_DELAY + 0.15}>
              <span className="text-outline">Ahmad</span> Dar
            </RevealLine>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: INTRO_DELAY + 0.4 }}
            className="mt-8 flex max-w-xl flex-col gap-6"
          >
            <p className="font-display text-xl font-medium text-foreground md:text-2xl">{profile.headline}</p>
            <p className="leading-relaxed text-muted-foreground text-pretty">{profile.intro}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollTo('work')}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Explore My Work
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="glass inline-flex h-12 items-center rounded-full px-6 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Contact Me
              </button>
            </div>
          </motion.div>
        </div>

        {/* Portrait + 3D core */}
        <div className="relative order-1 lg:order-2 lg:col-span-6 xl:col-span-6" style={{ perspective: 1200 }}>
          <div className="relative mx-auto aspect-4/5 w-full max-w-[min(30rem,85vw)] lg:max-w-xl">
            {!reducedMotion && <HeroScene particleCount={isMobile ? 180 : 600} />}

            {/* Cinematic rim light behind the subject */}
            <div
              aria-hidden="true"
              className="absolute inset-[12%] -z-10 rounded-full bg-primary/30 blur-[80px]"
            />

            <motion.div
              style={{ x: portraitX, y: portraitY, rotateX, rotateY, transformStyle: 'preserve-3d' }}
              initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
              transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: INTRO_DELAY - 0.2 }}
              className="relative h-full w-full"
            >
              <Image
                src={profile.portrait.src || "/digital-marketing-portfolio/placeholder.svg"}
                alt={profile.portrait.alt}
                width={profile.portrait.width}
                height={profile.portrait.height}
                priority
                sizes="(min-width: 1024px) 40vw, 85vw"
                className="h-full w-full object-contain mask-[linear-gradient(to_bottom,black_70%,transparent),radial-gradient(ellipse_at_center,black_55%,transparent_78%)] mask-intersect"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: INTRO_DELAY + 0.7 }}
              className="glass absolute right-0 bottom-[14%] rounded-xl px-4 py-3 md:-right-4"
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Education</p>
              <p className="font-display text-sm font-medium">BCA · University of Kashmir</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollTo('work')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: INTRO_DELAY + 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground md:flex"
        aria-label="Scroll to work"
      >
        Scroll
        <motion.span
          animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="size-4" aria-hidden="true" />
        </motion.span>
      </motion.button>
    </section>
  )
}
