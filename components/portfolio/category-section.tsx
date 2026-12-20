'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'
import type { Category } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { CategoryBackdrop, CategoryPanel } from './category-ambient'
import { GalleryGrid, useLightbox } from './gallery'
import { VideoPlayer } from './video-player'

const EASE = [0.22, 1, 0.36, 1] as const

export function CategorySection({ category, index }: { category: Category; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const flipped = index % 2 === 1

  // Lightbox covers the cover image plus any supplied gallery photos
  const lightboxItems = [category.cover, ...category.gallery]
  const { open, viewer } = useLightbox(lightboxItems)
  // With a video as the hero media, the cover moves into the gallery grid
  const gridItems = category.video ? lightboxItems : category.gallery
  const gridOffset = category.video ? 0 : 1

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const numberY = useTransform(scrollYProgress, [0, 1], ['30%', '-30%'])

  return (
    <section
      id={category.id}
      ref={ref}
      aria-labelledby={`${category.id}-title`}
      className="relative isolate overflow-hidden border-t border-border py-24 md:py-32"
    >
      <CategoryBackdrop variant={category.variant} />

      <div className="gutter mx-auto max-w-screen-2xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Copy */}
          <div className={cn('relative lg:col-span-5', flipped && 'lg:order-2')}>
            <motion.span
              aria-hidden="true"
              style={{ y: numberY }}
              className="text-outline pointer-events-none absolute -top-16 -left-2 font-display text-[9rem] leading-none font-bold select-none md:text-[12rem]"
            >
              {category.index}
            </motion.span>

            <div className="relative">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-cyan"
              >
                <span className="h-px w-8 bg-cyan" aria-hidden="true" />
                {category.label}
              </motion.p>

              <h2
                id={`${category.id}-title`}
                className="mt-5 overflow-hidden font-display text-4xl leading-[1.02] font-bold tracking-tight text-balance md:text-5xl xl:text-6xl"
              >
                <motion.span
                  className="block"
                  initial={{ y: '100%' }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  {category.title}
                </motion.span>
              </h2>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
              >
                <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground text-pretty">{category.summary}</p>

                <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-violet" aria-hidden="true" />
                  {category.workType}
                </p>

                <h3 className="sr-only">Skills</h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.04, duration: 0.4 }}
                      className="rounded-full bg-secondary px-3.5 py-1.5 text-sm text-secondary-foreground"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Featured media */}
          <motion.div
            initial={{ clipPath: flipped ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }}
            whileInView={{ clipPath: 'inset(0 0% 0 0%)' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className={cn('lg:col-span-7', flipped && 'lg:order-1')}
          >
            {category.video ? (
              <div className="relative">
                {category.variant === 'video' && (
                  <div aria-hidden="true" className="film-perf absolute -top-5 inset-x-6 h-2 opacity-70" />
                )}
                <VideoPlayer
                  src={category.video.src}
                  poster={category.cover.src}
                  title={category.video.title}
                  width={category.video.width}
                  height={category.video.height}
                  className="shadow-[0_40px_120px_-40px] shadow-primary/40"
                />
                {category.variant === 'video' && (
                  <div aria-hidden="true" className="film-perf absolute -bottom-5 inset-x-6 h-2 opacity-70" />
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={(e) => open(0, e.currentTarget)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-border shadow-[0_40px_120px_-40px] shadow-primary/30"
                style={{ aspectRatio: `${category.cover.width} / ${category.cover.height}` }}
                aria-label={`View full image: ${category.cover.alt}`}
              >
                <motion.div style={{ y: imageY }} className="absolute -inset-y-[7%] inset-x-0">
                  <Image
                    src={category.cover.src || "/digital-marketing-portfolio/placeholder.svg"}
                    alt={category.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-1000 ease-cine group-hover:scale-[1.03]"
                  />
                </motion.div>
                <span className="glass absolute right-4 bottom-4 flex size-11 items-center justify-center rounded-full opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="size-4" aria-hidden="true" />
                </span>
              </button>
            )}
          </motion.div>
        </div>

        {/* Atmosphere panel + gallery */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-14">
          <div className={cn('lg:col-span-5', flipped && 'lg:order-2')}>
            <CategoryPanel variant={category.variant} />
          </div>
          <div className={cn('lg:col-span-7', flipped && 'lg:order-1')}>
            <h3 className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Gallery</h3>
            <GalleryGrid
              items={gridItems}
              categoryTitle={category.navLabel}
              onOpen={(i, trigger) => open(i + gridOffset, trigger)}
            />
          </div>
        </div>
      </div>

      {viewer}
    </section>
  )
}
