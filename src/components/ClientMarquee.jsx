import { clients } from '../data/clients.js'

// Auto-scrolling, infinite logo marquee. The list is duplicated so the
// CSS translateX(-50%) loop appears seamless. Pauses on hover.
function ClientBadge({ client }) {
  return (
    <div className="group mx-3 flex h-24 min-w-[200px] items-center justify-center rounded-2xl border border-slate-200 bg-white px-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card-hover">
      {client.logo ? (
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          loading="lazy"
          className="max-h-12 w-auto max-w-[150px] object-contain opacity-90 transition-opacity duration-300 group-hover:opacity-100"
        />
      ) : (
        <span className="whitespace-nowrap font-display text-lg font-semibold text-slate-700">
          {client.name}
        </span>
      )}
    </div>
  )
}

export default function ClientMarquee({ reverse = false, duration = '40s' }) {
  const row = [...clients, ...clients]
  return (
    <div className="mask-fade-x relative w-full overflow-hidden py-2">
      <div
        className={`flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ '--marquee-duration': duration }}
      >
        {row.map((c, i) => (
          <ClientBadge key={`${c.name}-${i}`} client={c} />
        ))}
      </div>
    </div>
  )
}
