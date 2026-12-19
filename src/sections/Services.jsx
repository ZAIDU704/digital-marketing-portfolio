import Icon from '../components/Icon'
import SectionHead from '../components/Section'
import { scrollToId } from '../lib/gsap'
import { spotlight } from '../hooks/useSpotlight'
import { services, servicesNote } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHead eyebrow="Services" title="How I can help.">{servicesNote}</SectionHead>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <article key={s.title} {...spotlight} className="glass spot group rounded-2xl p-6 transition duration-500 hover:-translate-y-1 hover:border-volt/40" data-reveal>
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-volt2 transition group-hover:border-volt/50 group-hover:bg-volt/15"><Icon name={s.icon} className="h-5 w-5" /></span>
                <span className="font-display text-xs font-semibold text-white/25">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{s.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center" data-reveal>
          <button type="button" className="btn btn-primary" onClick={() => scrollToId('contact')}>Discuss a project<Icon name="arrow" className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  )
}
