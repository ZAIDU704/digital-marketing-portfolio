import { useEffect, useRef } from 'react'
import Icon from '../components/Icon'
import SectionHead from '../components/Section'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../utils'
import { journey, statusLabels } from '../data/journey'

export default function Journey() {
  const root = useRef(null)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.tl-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top',
        scrollTrigger: { trigger: '.tl-list', start: 'top 70%', end: 'bottom 70%', scrub: 0.4 } })
      gsap.utils.toArray('.tl-item').forEach((el) => {
        const dot = el.querySelector('.tl-dot')
        gsap.fromTo(dot, { scale: 0.6, boxShadow: '0 0 0 0 rgba(47,139,255,0)' }, { scale: 1, boxShadow: '0 0 24px 2px rgba(47,139,255,.55)', duration: 0.5, ease: 'back.out(2)',
          scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section id="journey" className="section" ref={root}>
      <div className="container-x">
        <SectionHead eyebrow="Learning journey" title="One milestone at a time.">
          The path so far — and what I’m exploring next. New milestones are added as I learn.
        </SectionHead>
        <ol className="tl-list relative mx-auto max-w-4xl">
          <span className="tl-line absolute bottom-0 left-5 top-0 w-px md:left-1/2" aria-hidden="true" />
          <span className="tl-fill absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-volt via-volt2 to-iris md:left-1/2" aria-hidden="true" />
          {journey.map((j, i) => (
            <li key={j.title} className={`tl-item relative mb-8 pl-14 md:mb-10 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`} data-reveal>
              <span className={`tl-dot absolute top-5 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-volt/50 bg-ink text-volt2 left-5 ${i % 2 ? 'md:left-0' : 'md:left-auto md:right-0 md:translate-x-1/2'}`}>
                <Icon name={j.icon} className="h-[1.1rem] w-[1.1rem]" />
              </span>
              <div className="glass rounded-2xl p-5 transition hover:border-volt/40">
                <div className={`flex items-center gap-3 ${i % 2 ? '' : 'md:flex-row-reverse'}`}>
                  <h3 className="font-display text-lg font-semibold text-white">{j.title}</h3>
                  <span className={`badge ${j.status === 'learning' ? 'badge-blue' : j.status === 'exploring' ? 'badge-purple' : 'badge-white'}`}>{statusLabels[j.status]}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
