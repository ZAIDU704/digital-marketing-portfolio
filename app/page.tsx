import { About } from '@/components/portfolio/about'
import { CategoryIndex } from '@/components/portfolio/category-index'
import { CategorySection } from '@/components/portfolio/category-section'
import { Contact } from '@/components/portfolio/contact'
import { Hero } from '@/components/portfolio/hero'
import { Loader } from '@/components/portfolio/loader'
import { SiteNav } from '@/components/portfolio/site-nav'
import { SmoothScroll } from '@/components/portfolio/smooth-scroll'
import { categories } from '@/lib/portfolio-data'

export default function Page() {
  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Loader />
      <div className="grain" aria-hidden="true" />
      <SiteNav />
      <main id="main">
        <Hero />
        <CategoryIndex />
        {categories.map((category, i) => (
          <CategorySection key={category.id} category={category} index={i} />
        ))}
        <About />
        <Contact />
      </main>
    </SmoothScroll>
  )
}
