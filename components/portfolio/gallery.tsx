'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ImagePlus, Maximize2, X } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { GalleryItem } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { useSmoothScroll } from './smooth-scroll'

function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onNavigate: (next: number) => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [direction, setDirection] = useState(0)
  const item = items[index]
  const multiple = items.length > 1

  const step = useCallback(
    (delta: number) => {
      setDirection(delta)
      onNavigate((index + delta + items.length) % items.length)
    },
    [index, items.length, onNavigate],
  )

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && multiple) step(1)
      if (e.key === 'ArrowLeft' && multiple) step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, step, multiple])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${item.alt}`}
      className="fixed inset-0 z-90 flex flex-col bg-background/95 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {index + 1} / {items.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex size-11 items-center justify-center rounded-full border border-border hover:bg-secondary"
          aria-label="Close image viewer"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 md:px-20">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.figure
            key={item.src}
            custom={direction}
            initial={{ opacity: 0, x: direction * 80, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -80, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            drag={multiple ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.3}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) step(1)
              else if (info.offset.x > 60) step(-1)
            }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-6xl flex-col items-center gap-4"
          >
            <Image
              src={item.src || "/digital-marketing-portfolio/placeholder.svg"}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="100vw"
              className="h-auto max-h-[75svh] w-auto rounded-xl object-contain"
              draggable={false}
            />
            <figcaption className="max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
              {item.caption ?? item.alt}
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        {multiple && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(-1)
              }}
              className="glass absolute left-3 flex size-12 items-center justify-center rounded-full md:left-6"
              aria-label="Previous image"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(1)
              }}
              className="glass absolute right-3 flex size-12 items-center justify-center rounded-full md:right-6"
              aria-label="Next image"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>
      <div className="h-6" />
    </motion.div>
  )
}

/** Hook shared by the featured cover and the gallery grid so both open the same viewer */
export function useLightbox(items: GalleryItem[]) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const { stop, start } = useSmoothScroll()

  const open = (i: number, trigger: HTMLElement) => {
    triggerRef.current = trigger
    setOpenIndex(i)
    stop()
  }
  const close = useCallback(() => {
    setOpenIndex(null)
    start()
    triggerRef.current?.focus()
  }, [start])

  const viewer = (
    <AnimatePresence>
      {openIndex !== null && (
        <Lightbox items={items} index={openIndex} onClose={close} onNavigate={setOpenIndex} />
      )}
    </AnimatePresence>
  )

  return { open, viewer }
}

export function GalleryGrid({
  items,
  onOpen,
  categoryTitle,
}: {
  items: GalleryItem[]
  onOpen: (index: number, trigger: HTMLElement) => void
  categoryTitle: string
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {items.map((item, i) => (
        <motion.li
          key={item.src}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
          className={cn(i === 0 && 'col-span-2')}
        >
          <button
            type="button"
            onClick={(e) => onOpen(i, e.currentTarget)}
            className="group relative block w-full overflow-hidden rounded-xl border border-border bg-card"
            style={{ aspectRatio: `${item.width} / ${item.height}` }}
            aria-label={`Open image: ${item.alt}`}
          >
            <Image
              src={item.src || "/digital-marketing-portfolio/placeholder.svg"}
              alt=""
              fill
              loading="lazy"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-cine group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-end justify-between bg-linear-to-t from-background/80 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="text-left text-xs text-foreground">{item.caption ?? 'View full image'}</span>
              <Maximize2 className="size-4 shrink-0" aria-hidden="true" />
            </span>
          </button>
        </motion.li>
      ))}

      {/* Honest empty slot — replaced as soon as real gallery files are listed in portfolio-data.ts */}
      <li className={cn('col-span-2', items.length === 0 && 'md:col-span-4')}>
        <div className="flex h-full min-h-32 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border p-4 text-center">
          <ImagePlus className="size-5 text-muted-foreground" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-muted-foreground">
            More {categoryTitle.toLowerCase()} work coming soon
          </p>
        </div>
      </li>
    </ul>
  )
}
