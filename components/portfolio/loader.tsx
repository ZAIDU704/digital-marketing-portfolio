'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

/** Short cinematic intro (~1.3s). Skipped entirely under reduced motion. */
export function Loader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setVisible(false), reduced ? 0 : 1300)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          aria-hidden="true"
          className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-6 bg-background"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="overflow-hidden">
            <motion.p
              className="font-display text-sm uppercase tracking-[0.5em] text-muted-foreground"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              Bilal Ahmad Dar
            </motion.p>
          </div>
          <div className="h-px w-40 overflow-hidden bg-border">
            <motion.div
              className="h-full bg-cyan"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
