import { lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'

// Route-level code splitting — each page ships as its own lazy chunk.
// The Suspense fallback (PageSkeleton) lives in Layout.
const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Team = lazy(() => import('./pages/Team.jsx'))
const Careers = lazy(() => import('./pages/Careers.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail.jsx'))
const Resources = lazy(() => import('./pages/Resources.jsx'))
const Solutions = lazy(() => import('./pages/Solutions.jsx'))
const Portfolio = lazy(() => import('./pages/Portfolio.jsx'))
const Clients = lazy(() => import('./pages/Clients.jsx'))
const Products = lazy(() => import('./pages/Products.jsx'))
const SeoAudit = lazy(() => import('./pages/SeoAudit.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />

        <Route path="about" element={<About />} />
        <Route path="about/team" element={<Team />} />
        <Route path="about/careers" element={<Careers />} />

        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />

        <Route path="resources" element={<Resources />} />
        <Route path="solutions" element={<Solutions />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="clients" element={<Clients />} />
        <Route path="products" element={<Products />} />
        <Route path="seo-audit" element={<SeoAudit />} />
        <Route path="contact" element={<Contact />} />

        {/* Legacy alias */}
        <Route path="projects" element={<Navigate to="/portfolio" replace />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
