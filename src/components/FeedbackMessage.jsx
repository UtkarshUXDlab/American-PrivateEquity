import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';

/**
 * Visibly distinct simulated outcome banner for success and failure states (FR-09).
 */
export default function FeedbackMessage({
  variant,
  title,
  message,
  onRetry,
  onDismiss,
}) {
  const isSuccess = variant === 'success';

  return (
    <div
      role="status"
      className={`rounded-xl border p-3.5 space-y-2 ${
        isSuccess
          ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
          : 'bg-red-50 border-red-300 text-red-950'
      }`}
    >
      <div className="flex items-start gap-2.5">
        {isSuccess ? (
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5"
            aria-hidden="true"
          />
        ) : (
          <AlertTriangle
            className="h-4 w-4 shrink-0 text-red-700 mt-0.5"
            aria-hidden="true"
          />
        )}
        <div className="space-y-0.5 text-xs">
          <p className="font-bold">{title}</p>
          <p className="leading-snug">{message}</p>
        </div>
      </div>

      {!isSuccess && onRetry && (
        <div className="pl-6">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Try Again</span>
          </button>
        </div>
      )}

      {isSuccess && onDismiss && (
        <div className="pl-6">
          <button
            type="button"
            onClick={onDismiss}
            className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded cursor-pointer"
          >
            Reset demo notice
          </button>
        </div>
      )}
    </div>
  );
}
