import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ChevronRight, Trash2 } from 'lucide-react';
import { useAppState } from '../context/useAppState.js';
import { companyContent } from '../content/companyContent.js';
import { formatTimestamp } from '../utils/formatDate.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';

/**
 * Saved Content screen (route: /saved).
 * Lists locally bookmarked APEG company information and investment approach topics.
 */
export default function SavedPage() {
  const { savedItems, removeSavedTopic } = useAppState();
  const [pendingRemoveId, setPendingRemoveId] = useState(null);

  const savedEntries = savedItems
    .map((entry) => {
      const topic = companyContent.discoverTopics.find((t) => t.id === entry.id);
      return topic ? { ...topic, savedAt: entry.savedAt } : null;
    })
    .filter(Boolean);

  return (
    <div className="px-4 py-5 space-y-5">
      <section className="space-y-1.5">
        <h1 className="font-serif text-2xl font-bold text-navy-900">
          Saved Content
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Bookmarked company information and investment approach topics.
        </p>
      </section>

      {savedEntries.length === 0 ? (
        <section className="rounded-2xl bg-white border border-slate-200/80 p-7 text-center space-y-3 shadow-xs">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-600 mx-auto">
            <Bookmark className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-navy-900">No Saved Items</h2>
            <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
              Tap the bookmark icon on any topic in Discover to save it for quick access.
            </p>
          </div>
          <div className="pt-1">
            <Link
              to="/discover"
              className="inline-flex items-center justify-center rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800 transition-colors"
            >
              Explore Discover
            </Link>
          </div>
        </section>
      ) : (
        <section aria-label="Bookmarked topics" className="space-y-3">
          {savedEntries.map((topic) => (
            <article
              key={topic.id}
              className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs space-y-2.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                    {topic.category}
                  </p>
                  <h2 className="text-sm font-bold text-navy-900 mt-0.5">
                    {topic.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingRemoveId(topic.id)}
                  aria-label={`Remove ${topic.title} from saved content`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {topic.summary}
              </p>

              <div className="pt-1 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">
                  Saved {formatTimestamp(topic.savedAt)}
                </span>
                <Link
                  to={topic.route}
                  className="inline-flex items-center gap-1 font-semibold text-navy-900 hover:text-gold-600"
                >
                  <span>Open</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}

      <ConfirmDialog
        isOpen={Boolean(pendingRemoveId)}
        title="Remove Saved Item?"
        message="This topic will be removed from your saved list on this device."
        confirmLabel="Remove"
        onConfirm={() => {
          if (pendingRemoveId) {
            removeSavedTopic(pendingRemoveId);
          }
          setPendingRemoveId(null);
        }}
        onCancel={() => setPendingRemoveId(null)}
      />
    </div>
  );
}
