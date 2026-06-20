import SeoAudit from '@/views/SeoAudit.jsx'

export const metadata = {
  title: 'Free SEO Audit',
  description:
    'Get a free SEO audit from Creative Crows Technologies. Discover how to improve your search rankings, traffic and conversions.',
  alternates: { canonical: '/seo-audit' },
}

export default function SeoAuditPage() {
  return <SeoAudit />
}
