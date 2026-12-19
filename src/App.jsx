import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Loader from './components/Loader'
import VideoModal from './components/VideoModal'
import Hero from './components/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Services from './sections/Services'
import Tools from './sections/Tools'
import Projects from './sections/Projects'
import Journey from './sections/Journey'
import Showcase from './sections/Showcase'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import { gsap, ScrollTrigger } from './lib/gsap'
import { prefersReducedMotion } from './utils'

export default function App() {
  const [ready, setReady] = useState(false)
  const [video, setVideo] = useState(null)
  const main = useRef(null)
  const done = useCallback(() => setReady(true), [])

  // Scroll-triggered reveal for every [data-reveal] element + page progress bar
  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion()) {
        ScrollTrigger.batch('[data-reveal]', {
          start: 'top 88%',
          once: true,
          onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true }),
        })
        gsap.set('[data-reveal]', { autoAlpha: 0 })
        gsap.utils.toArray('[data-float]').forEach((el) => gsap.to(el, { y: -8, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }))
      }
      gsap.to(document.getElementById('progress'), { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } })
    }, main)
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    // honour a #hash on first load
    return () => { clearTimeout(t); ctx.revert() }
  }, [ready])

  return (
    <>
      {!ready && <Loader onDone={done} />}
      <div id="progress" aria-hidden="true" />
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <Navbar />
      <main ref={main}>
        <Hero ready={ready} onPlay={setVideo} />
        <About />
        <Skills />
        <Services />
        <Tools />
        <Projects />
        <Journey />
        <Showcase onPlay={setVideo} />
        <Contact />
      </main>
      <Footer />
      {video && <VideoModal video={video} onClose={() => setVideo(null)} />}
    </>
  )
}
