import Contact from '@/views/Contact.jsx'

export const metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Creative Crows Technologies. Tell us about your project and our team will put together a tailored proposal.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return <Contact />
}
