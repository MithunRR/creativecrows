'use client'

import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import CTASection from '../components/CTASection.jsx'

const articles = [
  {
    title: '5 ways to speed up your website',
    category: 'Performance',
    excerpt: 'Practical, high-impact tweaks — from image optimisation to caching — that make your site load in a blink.',
    date: 'May 28, 2026',
    image: '/blog/blog-1.jpg',
  },
  {
    title: 'Why your business needs an AWS-hosted site',
    category: 'Cloud',
    excerpt: 'Reliability, security and elastic scale: what moving to AWS really means for growing businesses.',
    date: 'May 12, 2026',
    image: '/blog/news-1.jpg',
  },
  {
    title: 'SEO trends to watch in 2026',
    category: 'Marketing',
    excerpt: 'Search is changing fast. Here are the ranking factors and content strategies that matter this year.',
    date: 'Apr 30, 2026',
    image: '/blog/news-2.jpg',
  },
  {
    title: 'Designing for conversions, not just looks',
    category: 'Design',
    excerpt: 'A beautiful site that doesn’t convert is a missed opportunity. How to design with intent.',
    date: 'Apr 18, 2026',
    image: '/blog/blog-1.jpg',
  },
  {
    title: 'Mobile-first: why it still matters',
    category: 'Web',
    excerpt: 'Most of your visitors are on a phone. Building mobile-first isn’t optional — it’s the baseline.',
    date: 'Apr 02, 2026',
    image: '/blog/news-1.jpg',
  },
  {
    title: 'Choosing the right CMS for your business',
    category: 'Development',
    excerpt: 'WordPress, headless or custom? A clear-eyed guide to picking the platform that fits your needs.',
    date: 'Mar 21, 2026',
    image: '/blog/news-2.jpg',
  },
]

export default function Resources() {
  const handleSubscribe = (e) => {
    e.preventDefault()
  }

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Insights, guides & updates"
        subtitle="Practical advice on web, design, cloud and digital marketing from the Creative Crows team."
      />

      {/* Articles */}
      <section className="section">
        <div className="container-px">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a, i) => (
              <ScrollReveal key={a.title} delay={(i % 3) * 0.06}>
                <a
                  href="#"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-night-850/70 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-card-hover"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={a.image}
                      alt={a.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="inline-flex w-fit rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-300">
                      {a.category}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white transition-colors group-hover:text-brand-300">
                      {a.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{a.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xs text-slate-500">{a.date}</span>
                      <span className="flex items-center gap-1 text-sm font-semibold text-brand-300">
                        Read more
                        <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section section-alt">
        <div className="container-px">
          <ScrollReveal>
            <div className="card-surface mx-auto max-w-3xl p-8 text-center sm:p-12">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Get insights in your inbox
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-400">
                Subscribe for occasional tips on web, design and digital marketing. No spam — ever.
              </p>
              <form
                onSubmit={handleSubscribe}
                className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  aria-label="Email address"
                  className="input"
                />
                <button type="submit" className="btn-primary shrink-0">
                  Subscribe
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Need expert help instead?"
        highlight="expert help"
        subtitle="Skip the DIY — let our team handle it for you."
        primary={{ label: 'Get in touch', to: '/contact' }}
        secondary={{ label: 'Our services', to: '/services' }}
      />
    </>
  )
}
