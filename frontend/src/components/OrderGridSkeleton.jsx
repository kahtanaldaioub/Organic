import Skeleton from "./Skeleton";

export default function OrderGridSkeleton({ count = 6 }) {
  return (
    <div
      role="status"
      aria-label="Loading orders"
      className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="rounded-2xl border bg-white p-5 shadow-sm">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="mt-3 h-4 w-1/2" />
          <Skeleton className="mt-4 h-6 w-1/3" />
          <Skeleton className="mt-8 h-10 w-full rounded-xl" />
        </div>
      ))}
      <span className="sr-only">Loading orders...</span>
    </div>
  );
}
