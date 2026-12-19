import { useState } from 'react'
import Icon from '../components/Icon'
import SectionHead from '../components/Section'
import { site } from '../data/site'

export default function Contact() {
  const [f, setF] = useState({ name: '', topic: '', message: '' })
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))
  const mailto = `mailto:${site.email}`
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(f.topic.trim() || `Enquiry from ${f.name.trim() || 'your portfolio'}`)
    const body = encodeURIComponent(`Hi ZAID,\n\n${f.message.trim()}\n\n— ${f.name.trim()}`)
    window.location.href = `${mailto}?subject=${subject}&body=${body}`
  }
  const field = 'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 transition focus:border-volt focus:bg-white/[0.07] focus:outline-none'
  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="glass relative overflow-hidden rounded-[2rem] p-6 sm:p-12" data-reveal>
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-iris/25 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 h-80 w-80 rounded-full bg-volt/20 blur-[100px]" />
          <div className="relative grid gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="h2 mt-4">Have a Project or Growth Idea? Let’s Connect.</h2>
              <p className="lead mt-5">Tell me about your business or idea. I’ll reply by email.</p>

              <a href={mailto} className="btn btn-primary mt-8 w-full sm:w-auto"><Icon name="mail" className="h-5 w-5" />{site.email}</a>
              <p className="mt-4 flex items-center gap-2 text-sm text-white/50"><Icon name="pin" className="h-4 w-4 text-volt2" />{site.location}</p>

              <ul className="mt-8 grid grid-cols-2 gap-3">
                {site.socials.map((s) => {
                  const inner = (<><Icon name={s.icon} className="h-5 w-5 text-volt2" /><span className="text-sm font-medium text-white">{s.label}</span></>)
                  return (
                    <li key={s.id}>
                      {s.url ? (
                        <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-volt/50 hover:bg-white/10">{inner}<Icon name="external" className="ml-auto h-3.5 w-3.5 text-white/40" /></a>
                      ) : (
                        <div className="flex items-center gap-3 rounded-xl border border-dashed border-white/12 px-4 py-3 opacity-60" title={`Add your ${s.label} link in src/data/site.js`}>
                          {inner}<span className="ml-auto text-[0.62rem] uppercase tracking-wider text-white/40">Soon</span>
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            <form onSubmit={submit} className="space-y-4" aria-label="Email form">
              <p className="text-xs text-white/40">This opens your email app with the message ready to send — nothing is stored on this site.</p>
              <div><label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/50">Your name</label><input id="c-name" required autoComplete="name" className={field} placeholder="Your name" value={f.name} onChange={set('name')} /></div>
              <div><label htmlFor="c-topic" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/50">Subject</label><input id="c-topic" className={field} placeholder="e.g. Social media help for my shop" value={f.topic} onChange={set('topic')} /></div>
              <div><label htmlFor="c-msg" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/50">Message</label><textarea id="c-msg" required rows={5} className={`${field} resize-y`} placeholder="Tell me about your project or idea…" value={f.message} onChange={set('message')} /></div>
              <button type="submit" className="btn btn-primary w-full">Send via email<Icon name="arrow" className="h-4 w-4" /></button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
