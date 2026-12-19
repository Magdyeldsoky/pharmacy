export function CardSkeleton() {
    return (
        <div className="rounded-2xl border border-border bg-card p-4 animate-pulse">
            <div className="h-36 w-full rounded-xl bg-muted" />
            <div className="mt-4 h-4 w-2/3 rounded bg-muted" />
            <div className="mt-2 h-3 w-1/2 rounded bg-muted" />
            <div className="mt-6 flex items-center justify-between">
                <div className="h-5 w-16 rounded bg-muted" />
                <div className="h-8 w-24 rounded-full bg-muted" />
            </div>
        </div>
    )
}

export function GridSkeleton({ count = 9 }) {
    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
            {Array.from({ length: count }).map((_, i) => (
                <CardSkeleton key={i} />
            ))}
        </div>
    )
}
