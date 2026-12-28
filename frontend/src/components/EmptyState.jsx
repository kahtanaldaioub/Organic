import { PackageOpen, RefreshCw } from "lucide-react";

export default function EmptyState({
  title = "Nothing here yet",
  message = "There is no data to display right now.",
  onReload,
  reloadLabel = "Reload",
  onSecondaryAction,
  secondaryLabel,
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-6 py-10 text-center shadow-sm">
      <PackageOpen aria-hidden="true" className="mx-auto h-10 w-10 text-gray-400" />
      <h2 className="mt-4 text-lg font-bold text-gray-800">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-gray-500">{message}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {onReload && (
          <button
            type="button"
            onClick={onReload}
            className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2 font-semibold text-white transition hover:bg-green-800"
          >
            <RefreshCw aria-hidden="true" size={16} />
            {reloadLabel}
          </button>
        )}
        {onSecondaryAction && secondaryLabel && (
          <button
            type="button"
            onClick={onSecondaryAction}
            className="rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            {secondaryLabel}
          </button>
        )}
      </div>
    </div>
  );
}
