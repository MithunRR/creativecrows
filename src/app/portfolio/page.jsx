import Portfolio from '@/views/Portfolio.jsx'

export const metadata = {
  title: 'Portfolio',
  description:
    'Browse the Creative Crows portfolio — 250+ projects across web development, design, software and digital marketing for 182+ clients.',
  alternates: { canonical: '/portfolio' },
}

export default function PortfolioPage() {
  return <Portfolio />
}
