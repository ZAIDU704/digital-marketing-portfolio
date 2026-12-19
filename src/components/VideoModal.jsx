import { useEffect, useRef } from 'react'
import Icon from './Icon'
import { asset } from '../utils'

// Loads the video only after the visitor asks for it (keeps the page fast).
export default function VideoModal({ video, onClose }) {
  const ref = useRef(null)
  const closeBtn = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-black/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label={video.title} onClick={onClose}>
      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close video"
          className="absolute -top-12 right-0 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20">
          <Icon name="close" />
        </button>
        <video ref={ref} className="aspect-video w-full rounded-2xl bg-black shadow-glow" src={asset(video.src)} poster={asset(video.poster)}
          controls autoPlay playsInline preload="auto" />
        <p className="mt-3 text-center text-sm text-white/50">{video.title}</p>
      </div>
    </div>
  )
}
