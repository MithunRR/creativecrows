// Skeleton primitives + a full-page loader used as the Suspense fallback
// while lazy-loaded route chunks download.

export function SkeletonBox({ className = '' }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-night-700/60 ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="card-surface p-6">
      <SkeletonBox className="h-12 w-12 rounded-2xl" />
      <SkeletonBox className="mt-5 h-5 w-2/3" />
      <SkeletonBox className="mt-3 h-4 w-full" />
      <SkeletonBox className="mt-2 h-4 w-5/6" />
    </div>
  )
}

export default function PageSkeleton() {
  return (
    <div className="container-px py-32">
      <div className="mx-auto max-w-2xl text-center">
        <SkeletonBox className="mx-auto h-6 w-32 rounded-full" />
        <SkeletonBox className="mx-auto mt-6 h-12 w-3/4" />
        <SkeletonBox className="mx-auto mt-4 h-5 w-2/3" />
      </div>
      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
