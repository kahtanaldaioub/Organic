import { LoaderCircle } from "lucide-react";

export default function LoadingState({ label = "Loading...", fullScreen = false }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-3 text-green-700 ${
        fullScreen ? "min-h-[60vh]" : "py-10"
      }`}
    >
      <LoaderCircle aria-hidden="true" className="h-6 w-6 animate-spin" />
      <span>{label}</span>
    </div>
  );
}
