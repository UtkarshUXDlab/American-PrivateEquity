import { Loader2 } from 'lucide-react';

/**
 * Local UI loading indicator used during simulated form submission (FR-09).
 */
export default function LoadingIndicator({ label }) {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 rounded-xl bg-navy-900/5 border border-navy-900/15 px-3.5 py-2.5 text-xs font-medium text-navy-900"
    >
      <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
