import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarClock,
  Clock,
  FileEdit,
  Inbox,
  MessageSquare,
  Trash2,
} from 'lucide-react';
import { useAppState } from '../context/useAppState.js';
import { companyContent } from '../content/companyContent.js';
import { formatTimestamp } from '../utils/formatDate.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';

/**
 * My Activity screen (route: /activity).
 * Displays saved inquiry drafts, demo inquiry submissions, demo meeting requests,
 * and recent topic views with clear local-only status labels.
 */
export default function ActivityPage() {
  const {
    inquiryDraft,
    demoInquiries,
    demoMeetings,
    recentTopics,
    clearInquiryDraft,
    clearAllLocalData,
  } = useAppState();

  const [confirmAction, setConfirmAction] = useState(null); // 'draft' | 'all' | null

  const recentTopicDetails = recentTopics
    .map((entry) => {
      const topic = companyContent.discoverTopics.find((t) => t.id === entry.id);
      return topic ? { ...topic, viewedAt: entry.viewedAt } : null;
    })
    .filter(Boolean);

  const isEmpty =
    !inquiryDraft &&
    demoInquiries.length === 0 &&
    demoMeetings.length === 0 &&
    recentTopicDetails.length === 0;

  return (
    <div className="px-4 py-5 space-y-5">
      <section className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-navy-900">
            My Activity
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Local drafts, demo requests, and recent activity stored on this device.
          </p>
        </div>

        {!isEmpty && (
          <button
            type="button"
            onClick={() => setConfirmAction('all')}
            className="shrink-0 text-xs font-semibold text-red-700 hover:text-red-800 px-2 py-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
          >
            Clear all
          </button>
        )}
      </section>

      {isEmpty ? (
        <section className="rounded-2xl bg-white border border-slate-200/80 p-7 text-center space-y-3 shadow-xs">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 mx-auto">
            <Inbox className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-navy-900">No Local Activity Yet</h2>
            <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
              Your saved inquiry drafts, demo submissions, and meeting requests will appear here.
            </p>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
            <Link
              to="/inquiry"
              className="inline-flex items-center justify-center rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800 transition-colors"
            >
              Start an Inquiry
            </Link>
            <Link
              to="/meeting"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
            >
              Request a Meeting
            </Link>
          </div>
        </section>
      ) : (
        <div className="space-y-5">
          {/* Saved Inquiry Draft */}
          {inquiryDraft && (
            <section aria-label="Saved inquiry draft" className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-0.5">
                Saved Draft
              </h2>
              <div className="rounded-2xl bg-gold-100/60 border border-gold-500/40 p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <FileEdit className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-navy-900">
                        {inquiryDraft.category || 'Unfinished Inquiry'}
                      </p>
                      <p className="text-[11px] text-slate-600">
                        Saved {formatTimestamp(inquiryDraft.updatedAt)}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-navy-900 border border-gold-500/30">
                    Local Draft
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to="/inquiry"
                    className="flex-1 inline-flex items-center justify-center rounded-xl bg-navy-900 px-3 py-2 text-xs font-semibold text-white hover:bg-navy-800 transition-colors"
                  >
                    Resume Draft
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConfirmAction('draft')}
                    aria-label="Delete saved inquiry draft"
                    className="inline-flex items-center justify-center h-9 w-9 rounded-xl border border-red-200 bg-white text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Demo Inquiry Submissions */}
          {demoInquiries.length > 0 && (
            <section aria-label="Demo inquiry submissions" className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-0.5">
                Demo Inquiries
              </h2>
              <div className="space-y-2.5">
                {demoInquiries.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-navy-900 shrink-0" aria-hidden="true" />
                        <h3 className="text-xs font-bold text-navy-900">
                          {item.category}
                        </h3>
                      </div>
                      <span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-[10px] font-semibold text-navy-900">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {item.message}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {item.fullName} &middot; {formatTimestamp(item.createdAt)}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Demo Meeting Requests */}
          {demoMeetings.length > 0 && (
            <section aria-label="Demo meeting requests" className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-0.5">
                Demo Meeting Requests
              </h2>
              <div className="space-y-2.5">
                {demoMeetings.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CalendarClock className="h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
                        <h3 className="text-xs font-bold text-navy-900">
                          {item.purpose}
                        </h3>
                      </div>
                      <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[10px] font-semibold text-amber-900">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 font-medium">
                      Preferred: {item.preferredDate} at {item.preferredTime}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Requested {formatTimestamp(item.createdAt)}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Recently Viewed */}
          {recentTopicDetails.length > 0 && (
            <section aria-label="Recent activity" className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-0.5">
                Recently Viewed
              </h2>
              <div className="space-y-2">
                {recentTopicDetails.map((topic) => (
                  <Link
                    key={topic.id}
                    to={topic.route}
                    className="flex items-center justify-between rounded-2xl bg-white border border-slate-200/80 px-4 py-3 shadow-xs hover:border-gold-500/60 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Clock className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-navy-900 truncate">
                          {topic.title}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Viewed {formatTimestamp(topic.viewedAt)}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      <ConfirmDialog
        isOpen={confirmAction === 'draft'}
        title="Delete Saved Draft?"
        message="This will remove your unfinished local inquiry draft from this device."
        confirmLabel="Delete Draft"
        onConfirm={() => {
          clearInquiryDraft();
          setConfirmAction(null);
        }}
        onCancel={() => setConfirmAction(null)}
      />

      <ConfirmDialog
        isOpen={confirmAction === 'all'}
        title="Clear Local Activity?"
        message="This removes all saved drafts, demo inquiries, demo meeting requests, and recent views from this browser."
        confirmLabel="Clear All"
        onConfirm={() => {
          clearAllLocalData();
          setConfirmAction(null);
        }}
        onCancel={() => setConfirmAction(null)}
      />
    </div>
  );
}
