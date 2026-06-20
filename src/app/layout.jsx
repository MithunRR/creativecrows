import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ChatbotWidget from '../components/ChatbotWidget.jsx'
import FloatingActions from '../components/FloatingActions.jsx'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://creativecrows.com'),
  title: {
    default: 'Creative Crows Technologies — Web, Design & Digital Marketing',
    template: '%s | Creative Crows Technologies',
  },
  description:
    'Creative Crows Technologies — premium web development, design, software, mobile apps, and digital marketing solutions since 2012. 182+ clients, 250+ projects.',
  keywords: [
    'web development',
    'web design',
    'digital marketing',
    'SEO',
    'software development',
    'mobile apps',
    'branding',
    'Creative Crows',
  ],
  authors: [{ name: 'Creative Crows Technologies' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Creative Crows Technologies',
    title: 'Creative Crows Technologies',
    description:
      'Empowering your online presence — web development, design & digital marketing.',
    url: 'https://creativecrows.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Creative Crows Technologies',
    description:
      'Empowering your online presence — web development, design & digital marketing.',
  },
  icons: { icon: '/favicon.svg' },
}

export const viewport = {
  themeColor: '#070710',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ChatbotWidget />
          <FloatingActions />
        </div>
      </body>
    </html>
  )
}
