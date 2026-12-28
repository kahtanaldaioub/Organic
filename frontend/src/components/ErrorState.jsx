import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load this information. Check your connection and try again.",
  onRetry,
  retryLabel = "Reload",
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center"
    >
      <AlertTriangle aria-hidden="true" className="mx-auto h-10 w-10 text-red-600" />
      <h2 className="mt-4 text-lg font-bold text-gray-800">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-gray-600">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2 font-semibold text-white transition hover:bg-red-800"
        >
          <RefreshCw aria-hidden="true" size={16} />
          {retryLabel}
        </button>
      )}
    </div>
  );
}
