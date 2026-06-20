import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Page not found',
}

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-radial-glow" />
      <div className="container-px text-center">
        <p className="font-display text-8xl font-bold gradient-text sm:text-9xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-slate-400">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            <Home size={18} />
            Back to home
          </Link>
          <Link href="/contact" className="btn-ghost">
            <ArrowLeft size={18} />
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}
