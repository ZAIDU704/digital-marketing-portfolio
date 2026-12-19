import { useState } from 'react'
import Icon from '../components/Icon'
import SectionHead from '../components/Section'
import { asset } from '../utils'
import { spotlight } from '../hooks/useSpotlight'
import { featuredVideo, creativeItems } from '../data/media'

function Img({ name, fallback, alt, className }) {
  const [src, setSrc] = useState(asset(name))
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`grid place-items-center bg-coal text-xs text-white/40 ${className}`}>Image unavailable</div>
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={className}
    onError={() => (fallback && src !== asset(fallback) ? setSrc(asset(fallback)) : setFailed(true))} />
}

export default function Showcase({ onPlay }) {
  return (
    <section id="showcase" className="section">
      <div className="container-x">
        <SectionHead eyebrow="Video & creative" title="Cinematic introduction.">
          The video loads only when you press play, so the page stays fast.
        </SectionHead>

        <button type="button" onClick={() => onPlay(featuredVideo)} data-reveal aria-label={`Play video: ${featuredVideo.title}`}
          className="group relative block w-full overflow-hidden rounded-[2rem] border border-white/10 shadow-glow">
          <Img name={featuredVideo.poster} alt="" className="aspect-video w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/30" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white text-ink transition group-hover:scale-110 sm:h-24 sm:w-24">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/30 [animation-duration:2.4s]" />
              <Icon name="play" className="relative ml-1 h-8 w-8" />
            </span>
          </span>
          <span className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-left">
            <span><span className="block text-[0.7rem] uppercase tracking-[0.25em] text-volt2">Introduction</span><span className="font-display text-xl font-semibold text-white sm:text-2xl">{featuredVideo.title}</span></span>
            <span className="badge badge-white hidden sm:inline-flex">Play</span>
          </span>
        </button>

        <h3 className="mt-16 mb-6 font-display text-xl font-semibold text-white" data-reveal>Creative samples</h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {creativeItems.map((c) => (
            <figure key={c.id} {...spotlight} className="glass spot group overflow-hidden rounded-2xl" data-reveal>
              <div className="relative aspect-video overflow-hidden">
                {c.kind === 'image' && <Img name={c.image} fallback={c.fallback} alt={c.caption} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />}
                {c.kind === 'video' && (
                  <button type="button" onClick={() => onPlay({ title: c.title, src: c.src, poster: c.poster })} className="relative block h-full w-full" aria-label={`Play ${c.title}`}>
                    <Img name={c.poster} alt="" className="h-full w-full object-cover" />
                    <span className="absolute inset-0 grid place-items-center bg-black/30"><span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink"><Icon name="play" className="ml-0.5 h-5 w-5" /></span></span>
                  </button>
                )}
                {c.kind === 'placeholder' && (
                  <div className="grid h-full place-items-center border-b border-dashed border-white/15 bg-gradient-to-br from-coal to-night">
                    <span className="badge badge-warn">Placeholder</span>
                  </div>
                )}
              </div>
              <figcaption className="p-4"><span className="block font-display text-sm font-semibold text-white">{c.title}</span><span className="mt-1 block text-xs text-white/45">{c.caption}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
