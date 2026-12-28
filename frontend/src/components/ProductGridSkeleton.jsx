import Skeleton from "./Skeleton";

export default function ProductGridSkeleton({ count = 8 }) {
  return (
    <div
      role="status"
      aria-label="Loading products"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
        >
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="mt-4 h-5 w-3/4" />
          <Skeleton className="mt-2 h-4 w-1/3" />
          <Skeleton className="mt-3 h-6 w-1/2" />
          <Skeleton className="mt-5 h-10 w-full rounded-xl" />
        </div>
      ))}
      <span className="sr-only">Loading products...</span>
    </div>
  );
}
