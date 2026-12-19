import Icon from '../components/Icon'
import { scrollToId } from '../lib/gsap'
import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-12">
      <div className="container-x flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-display text-xl font-bold tracking-[0.2em] text-white">ZAID</p>
          <p className="text-sm text-white/50">{site.fullName}</p>
          <p className="mt-3 grad-text font-display text-sm font-semibold">{site.tagline}</p>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-white/40">Digital Marketing | SEO | Paid Advertising | Lead Generation | Marketing Automation<br />© {new Date().getFullYear()} {site.fullName}. All rights reserved.</p>
        <button type="button" onClick={() => scrollToId('top')} className="btn btn-ghost !min-h-[2.5rem] !px-5" aria-label="Back to top"><Icon name="arrowUp" className="h-4 w-4" />Top</button>
      </div>
    </footer>
  )
}
