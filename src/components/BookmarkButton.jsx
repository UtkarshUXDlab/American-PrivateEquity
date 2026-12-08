import { Bookmark } from 'lucide-react';

/**
 * Reusable touch-friendly bookmark toggle for approved APEG content.
 */
export default function BookmarkButton({ isSaved, onToggle, title }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isSaved}
      aria-label={isSaved ? `Remove ${title} from saved` : `Save ${title}`}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 cursor-pointer ${
        isSaved
          ? 'bg-navy-900 border-navy-900 text-[#E3C687]'
          : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-navy-900 hover:border-gold-500/50'
      }`}
    >
      <Bookmark
        className="h-4 w-4"
        fill={isSaved ? 'currentColor' : 'none'}
        aria-hidden="true"
      />
    </button>
  );
}
