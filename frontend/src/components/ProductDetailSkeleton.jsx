import Skeleton from "./Skeleton";

export default function ProductDetailSkeleton() {
  return (
    <div className="min-h-[60vh] bg-gradient-to-br from-green-50 via-white to-emerald-50 px-6 py-12">
      <div className="mx-auto max-w-6xl" role="status" aria-label="Loading product details">
        <Skeleton className="mb-6 h-5 w-24" />
        <div className="grid gap-8 md:grid-cols-2">
          <Skeleton className="h-80 w-full rounded-2xl md:h-96" />
          <div className="space-y-4">
            <Skeleton className="h-9 w-4/5" />
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-9 w-1/2" />
            <Skeleton className="mt-8 h-5 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="mt-8 h-12 w-full rounded-xl" />
          </div>
        </div>
        <span className="sr-only">Loading product details...</span>
      </div>
    </div>
  );
}
