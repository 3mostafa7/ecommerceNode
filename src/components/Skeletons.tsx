export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col animate-pulse">
      <div className="aspect-square rounded-lg bg-secondary mb-3" />
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="h-4 bg-secondary rounded w-3/4" />
          <div className="h-3 bg-secondary rounded w-1/3" />
        </div>
        <div className="h-9 w-9 rounded-md bg-secondary" />
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="container py-12 md:py-20 animate-pulse">
      <div className="h-4 w-24 bg-secondary rounded mb-8" />
      <div className="grid md:grid-cols-2 gap-8 md:gap-16">
        <div className="aspect-square rounded-lg bg-secondary" />
        <div className="flex flex-col justify-center space-y-4">
          <div className="h-3 w-16 bg-secondary rounded" />
          <div className="h-8 w-3/4 bg-secondary rounded" />
          <div className="h-6 w-20 bg-secondary rounded" />
          <div className="space-y-2 mt-4">
            <div className="h-4 bg-secondary rounded w-full" />
            <div className="h-4 bg-secondary rounded w-5/6" />
            <div className="h-4 bg-secondary rounded w-2/3" />
          </div>
          <div className="space-y-2 mt-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-4 bg-secondary rounded w-1/2" />
            ))}
          </div>
          <div className="h-12 bg-secondary rounded w-full md:w-48 mt-4" />
        </div>
      </div>
    </div>
  );
}

export function CartItemSkeleton() {
  return (
    <div className="flex gap-4 p-4 rounded-lg bg-card border animate-pulse">
      <div className="shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-md bg-secondary" />
      <div className="flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-4 bg-secondary rounded w-1/2" />
          <div className="h-3 bg-secondary rounded w-1/4" />
        </div>
        <div className="flex items-center gap-2 mt-2">
          <div className="h-8 w-8 rounded-md bg-secondary" />
          <div className="h-4 w-8 bg-secondary rounded" />
          <div className="h-8 w-8 rounded-md bg-secondary" />
        </div>
      </div>
    </div>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="animate-pulse mb-10">
      <div className="h-3 w-20 bg-secondary rounded mb-2" />
      <div className="h-10 w-64 bg-secondary rounded" />
    </div>
  );
}
