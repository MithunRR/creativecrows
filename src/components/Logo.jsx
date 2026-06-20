import { Link } from 'react-router-dom'

// Uses the real Creative Crows logo. It's set on a clean rounded white chip so
// the logo's charcoal wordmark stays crisp on the dark header & footer.
export default function Logo({ className = '' }) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center ${className}`}
      aria-label="Creative Crows Technologies — home"
    >
      <span className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-[1.03]">
        <img
          src="/brand/logo.png"
          alt="Creative Crows Technologies"
          width="133"
          height="85"
          className="h-8 w-auto sm:h-9"
        />
      </span>
    </Link>
  )
}
