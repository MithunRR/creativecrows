import { services } from '../data/services.js'

const BASE = 'https://creativecrows.com'

export default function sitemap() {
  const staticRoutes = [
    '',
    '/about',
    '/about/team',
    '/about/careers',
    '/services',
    '/resources',
    '/solutions',
    '/portfolio',
    '/clients',
    '/products',
    '/seo-audit',
    '/contact',
  ].map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.7,
  }))

  const serviceRoutes = services.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticRoutes, ...serviceRoutes]
}
