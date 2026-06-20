import { services } from './services.js'

// Primary navigation. Items with `children` render as dropdowns.
// The Services item uses a multi-column mega menu (mega: true).
export const mainNav = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'Who We Are', to: '/about' },
      { label: 'Our Team', to: '/about/team' },
      { label: 'We Are Hiring', to: '/about/careers' },
    ],
  },
  {
    label: 'Services',
    to: '/services',
    mega: true,
    children: services.map((s) => ({
      label: s.title,
      to: `/services/${s.slug}`,
      icon: s.icon,
      desc: s.short,
    })),
  },
  { label: 'Resources', to: '/resources' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Our Client', to: '/clients' },
  { label: 'Contact', to: '/contact' },
]
