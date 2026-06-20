import Clients from '@/views/Clients.jsx'

export const metadata = {
  title: 'Our Clients',
  description:
    'The brands that trust Creative Crows Technologies. 182+ clients partnered with us for web, design and digital marketing.',
  alternates: { canonical: '/clients' },
}

export default function ClientsPage() {
  return <Clients />
}
