export function Skeleton({ className = '' }) {
  return <div className={`bg-bg-hover rounded animate-pulse ${className}`} />
}

export function FileTableSkeleton({ rows = 6 }) {
  return (
    <div className="surface overflow-hidden">
      <div className="grid grid-cols-[1fr_120px_140px_90px_40px] gap-4 px-4 py-2.5 border-b border-border-subtle text-xs font-medium text-text-muted">
        <div>Name</div>
        <div>Owner</div>
        <div>Last modified</div>
        <div>File size</div>
        <div />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="grid grid-cols-[1fr_120px_140px_90px_40px] gap-4 px-4 py-3 border-b border-border-subtle last:border-0 items-center"
        >
          <div className="flex items-center gap-3">
            <Skeleton className="w-8 h-8 rounded-md shrink-0" />
            <Skeleton className="h-3.5 w-32" />
          </div>
          <Skeleton className="h-3.5 w-16" />
          <Skeleton className="h-3.5 w-24" />
          <Skeleton className="h-3.5 w-12" />
          <Skeleton className="w-5 h-5 rounded" />
        </div>
      ))}
    </div>
  )
}

export function FileGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="surface p-3">
          <Skeleton className="w-full aspect-[4/3] rounded-md mb-3" />
          <Skeleton className="h-3 w-3/4 mb-2" />
          <Skeleton className="h-2.5 w-1/2" />
        </div>
      ))}
    </div>
  )
}
