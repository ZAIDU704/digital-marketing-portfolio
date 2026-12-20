'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'
import Image from 'next/image'
import { useFinePointer } from '@/hooks/use-media'
import { categories, type Category } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { useSmoothScroll } from './smooth-scroll'

/** Card with pointer-driven 3D tilt and a moving glare highlight */
function TiltCard({ category, featured, index }: { category: Category; featured: boolean; index: number }) {
  const finePointer = useFinePointer()
  const { scrollTo } = useSmoothScroll()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [7, -7]), { stiffness: 180, damping: 20 })
  const ry = useSpring(useTransform(px, [0, 1], [-9, 9]), { stiffness: 180, damping: 20 })
  const glare = useTransform(
    [px, py] as never,
    ([x, y]: number[]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, oklch(1 0 0 / 0.18), transparent 55%)`,
  )

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.08 }}
      className={cn(featured && 'md:col-span-2')}
      style={{ perspective: 1000 }}
    >
      <motion.a
        href={`#${category.id}`}
        onClick={(e) => {
          e.preventDefault()
          scrollTo(category.id)
        }}
        onPointerMove={(e) => {
          if (!finePointer) return
          const r = e.currentTarget.getBoundingClientRect()
          px.set((e.clientX - r.left) / r.width)
          py.set((e.clientY - r.top) / r.height)
        }}
        onPointerLeave={() => {
          px.set(0.5)
          py.set(0.5)
        }}
        style={finePointer ? { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' } : undefined}
        className="group relative block overflow-hidden rounded-2xl border border-border bg-card"
      >
        <div className="relative aspect-16/9 overflow-hidden">
          <Image
            src={category.cover.src || "/digital-marketing-portfolio/placeholder.svg"}
            alt=""
            fill
            sizes={featured ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
            className="object-cover transition-transform duration-700 ease-cine group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-card via-card/10 to-transparent" />
          {finePointer && (
            <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: glare }} />
          )}
          {category.video && (
            <span className="glass absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wider">
              <Play className="size-3 fill-current" aria-hidden="true" />
              Video
            </span>
          )}
        </div>
        <div className="flex items-end justify-between gap-4 p-5" style={{ transform: 'translateZ(30px)' }}>
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-cyan">
              {category.index} · {category.label}
            </p>
            <h3 className="mt-2 font-display text-lg font-semibold text-balance md:text-xl">{category.title}</h3>
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-hover:border-cyan group-hover:bg-cyan group-hover:text-accent-foreground">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </motion.a>
    </motion.li>
  )
}

export function CategoryIndex() {
  return (
    <section id="work" aria-labelledby="work-title" className="gutter relative mx-auto max-w-screen-2xl py-24 md:py-32">
      <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Selected Disciplines</p>
          <h2 id="work-title" className="font-display text-4xl font-bold tracking-tight text-balance md:text-6xl">
            Seven ways I work
            <span className="text-muted-foreground"> across creativity and technology.</span>
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">
          Each chapter shows real supplied work and an honest label — creative showcase, skill demonstration or
          technical exploration.
        </p>
      </div>

      <ul className="grid gap-5 md:grid-cols-3">
        {categories.map((category, i) => (
          <TiltCard key={category.id} category={category} index={i} featured={i === 0 || i === 2} />
        ))}
      </ul>
    </section>
  )
}
