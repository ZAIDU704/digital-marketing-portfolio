import { useEffect, useRef } from 'react'
import Icon from './Icon'
import { RingCard, ringItems } from './RingCards'
import { gsap, ScrollTrigger, scrollToId } from '../lib/gsap'
import { asset, prefersReducedMotion } from '../utils'
import { site } from '../data/site'
import { featuredVideo } from '../data/media'

export default function Hero({ ready, onPlay }) {
  const root = useRef(null)
  const stage = useRef(null)
  const cards = useRef([])
  const drag = useRef({ rot: 0, vel: 0, on: false, x: 0 })

  // Intro choreography once the loader has left
  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      // fromTo with explicit end values avoids reading mid-transition CSS state
      tl.fromTo('.h-eyebrow', { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 })
        .fromTo('.h-zaid span', { yPercent: 120, rotateX: -50, autoAlpha: 0 }, { yPercent: 0, rotateX: 0, autoAlpha: 1, duration: 1, stagger: 0.08 }, '<0.1')
        .fromTo('.h-real', { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, '-=0.6')
        .fromTo('.h-line', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1 }, '-=0.5')
        .fromTo('.h-cta', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12, clearProps: 'transform' }, '-=0.5')
        .fromTo('.h-photo', { y: 60, autoAlpha: 0, scale: 0.94 }, { y: 0, autoAlpha: 1, scale: 1, duration: 1.3 }, 0.15)
        .fromTo('.h-glow', { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.6 }, 0.1)
        .fromTo('.h-hint', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 }, '-=0.3')
    }, root)
    return () => ctx.revert()
  }, [ready])

  // 3D ring: billboard cards placed on an ellipse, drag-to-rotate, mouse parallax, scroll depth.
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const reduce = prefersReducedMotion()
    const d = drag.current
    let R = 240
    const measure = () => { R = Math.max(100, el.clientWidth * 0.37) }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)

    const n = ringItems.length
    const place = () => {
      cards.current.forEach((c, i) => {
        if (!c) return
        const th = ((d.rot + (i * 360) / n) * Math.PI) / 180
        const z = Math.cos(th) * R
        const depth = (Math.cos(th) + 1) / 2 // 1 = front, 0 = back
        gsap.set(c, {
          x: Math.sin(th) * R * 1.02,
          y: Math.cos(th) * R * 0.2 - R * 0.02,
          z,
          rotationY: -Math.sin(th) * 22,
          scale: 0.7 + depth * 0.3,
          opacity: 0.28 + depth * 0.72,
          xPercent: -50,
          yPercent: -50,
          force3D: true,
        })
      })
    }
    place()

    const tick = (_, dt) => {
      if (!d.on) {
        d.vel *= 0.94
        d.rot += (reduce ? 0 : 0.045 * dt) + d.vel
      }
      place()
    }
    gsap.ticker.add(tick)

    const down = (e) => { d.on = true; d.x = e.clientX; d.vel = 0; el.setPointerCapture?.(e.pointerId) }
    const move = (e) => {
      if (!d.on) return
      const dx = e.clientX - d.x
      d.x = e.clientX
      d.rot += dx * 0.45
      d.vel = dx * 0.12
    }
    const up = () => { d.on = false }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)

    // Mouse-driven depth & perspective on the whole stage
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.9, ease: 'power3.out' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.9, ease: 'power3.out' })
    const onMouse = (e) => {
      if (reduce) return
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      ry(nx * 10); rx(-ny * 8)
    }
    window.addEventListener('mousemove', onMouse, { passive: true })

    // Scroll-driven: the scene drifts and softens as the user leaves the hero
    const ctx = gsap.context(() => {
      if (reduce) return
      // On phones the 3D scene sits below the copy, so only fade it on large screens.
      if (window.innerWidth >= 1024) gsap.to('.h-scene', { yPercent: 10, scale: 0.94, autoAlpha: 0.2, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      if (window.innerWidth >= 1024) gsap.to('.h-copy', { yPercent: -8, autoAlpha: 0.1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: '20% top', end: 'bottom top', scrub: true } })
      gsap.to('.h-orb', { yPercent: (i) => (i % 2 ? -30 : 30), ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, root)

    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      window.removeEventListener('mousemove', onMouse)
      ctx.revert()
    }
  }, [])

  return (
    <section id="top" ref={root} className="noise relative isolate min-h-[100svh] overflow-hidden pt-24 sm:pt-28" aria-label="Introduction">
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="h-orb absolute -left-32 top-24 h-[28rem] w-[28rem] rounded-full bg-volt/20 blur-[120px]" />
        <div className="h-orb absolute -right-24 top-0 h-[30rem] w-[30rem] rounded-full bg-iris/25 blur-[130px]" />
        <div className="grid-floor" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-x grid items-center gap-6 pb-16 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-4">
        {/* copy */}
        <div className="h-copy relative z-10">
          <p className="h-eyebrow eyebrow">Digital Marketing &amp; Automation</p>
          <h1 className="mt-5">
            <span className="sr-only">{site.nickname} — {site.fullName}. </span>
            <span className="h-zaid block overflow-hidden pb-2 font-display text-[clamp(4.5rem,15vw,10.5rem)] font-extrabold leading-[0.9] tracking-[-0.03em]" style={{ perspective: 600 }} aria-hidden="true">
              {'ZAID'.split('').map((c, i) => (
                <span key={i} className="inline-block grad-text">{c}</span>
              ))}
            </span>
            <span className="h-real mt-1 block font-display text-lg font-medium uppercase tracking-[0.42em] text-white/70 sm:text-2xl">{site.fullName}</span>
          </h1>

          <p className="h-line mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-volt2 sm:text-base">
            Digital Marketing <span className="mx-1 text-white/30">·</span> <span className="block sm:inline">SEO | Paid Ads | Automation</span>
          </p>
          <p className="h-line mt-5 max-w-xl font-display text-2xl font-semibold leading-snug text-white sm:text-[2rem]">{site.headline}</p>
          <p className="h-line mt-4 max-w-lg text-base leading-relaxed text-white/60">{site.subheadline}</p>

          <div className="h-cta mt-8 flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-primary" onClick={() => scrollToId('projects')}>Explore My Portfolio<Icon name="arrow" className="h-4 w-4" /></button>
            <button type="button" className="btn btn-ghost" onClick={() => scrollToId('contact')}>Let’s Connect</button>
          </div>

          <button type="button" onClick={() => onPlay(featuredVideo)}
            className="h-cta glass group mt-8 flex w-full max-w-sm items-center gap-4 rounded-2xl p-2.5 pr-5 text-left transition hover:border-volt/50" aria-label="Play introduction video">
            <span className="relative block h-16 w-28 shrink-0 overflow-hidden rounded-xl">
              <img src={asset(featuredVideo.poster)} alt="" width="224" height="126" loading="eager" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-black/35"><span className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink shadow-glow"><Icon name="play" className="ml-0.5 h-4 w-4" /></span></span>
            </span>
            <span>
              <span className="block text-[0.68rem] uppercase tracking-[0.22em] text-volt2">Intro video</span>
              <span className="block font-display text-sm font-semibold text-white">Watch ZAID’s introduction</span>
              <span className="block text-xs text-white/45">About 9 seconds</span>
            </span>
          </button>
        </div>

        {/* 3D scene */}
        <div className="h-scene relative mx-auto w-full max-w-[34rem] select-none lg:max-w-none">
          <div className="scene relative mx-auto aspect-[4/5] w-full max-w-[36rem] sm:aspect-[1/1.08]">
            <div className="h-glow absolute left-1/2 top-[46%] h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,139,255,.55),rgba(139,92,246,.28)_60%,transparent)] blur-2xl" />
            {/* orbit guide rings */}
            <div className="absolute left-1/2 top-[52%] h-[86%] w-[104%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" style={{ transform: 'translate(-50%,-50%) rotateX(74deg)' }} />
            <div className="absolute left-1/2 top-[52%] h-[64%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-volt/20" style={{ transform: 'translate(-50%,-50%) rotateX(74deg)' }} />

            <div ref={stage} className="stage absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" role="img" aria-label="Interactive 3D ring of marketing disciplines rotating around ZAID. Drag to rotate.">
              {/* person — sits at depth 0 so ring cards pass in front of and behind him */}
              <div className="h-photo pointer-events-none absolute bottom-0 left-[8%] w-[84%]">
                <img src={asset('zaidm4.webp')} alt="Portrait of ZAID (Bilal Ahmad Dar)" width="800" height="1000" fetchpriority="high" decoding="async"
                  className="w-full" style={{ filter: 'drop-shadow(0 0 34px rgba(92,200,255,.35)) drop-shadow(0 30px 40px rgba(0,0,0,.6))', WebkitMaskImage: 'linear-gradient(to bottom,#000 78%,transparent 100%)', maskImage: 'linear-gradient(to bottom,#000 78%,transparent 100%)' }} />
              </div>
              {/* ring */}
              <div className="ring absolute left-1/2 top-[46%] h-0 w-0">
                {ringItems.map((item, i) => (
                  <div key={item.label} ref={(r) => (cards.current[i] = r)} className="ring-card"><RingCard item={item} /></div>
                ))}
              </div>
            </div>
          </div>
          <p className="h-hint mt-2 flex items-center justify-center gap-2 text-[0.68rem] uppercase tracking-[0.3em] text-white/40">
            <span className="rounded-full border border-white/15 px-2 py-0.5 text-white/70">360°</span> Drag to rotate
          </p>
        </div>
      </div>

      <button type="button" onClick={() => scrollToId('about')} aria-label="Scroll to About" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.35em] text-white/40 transition hover:text-white lg:flex">
        Scroll
        <span className="h-9 w-px bg-gradient-to-b from-volt2 to-transparent" />
      </button>
    </section>
  )
}
