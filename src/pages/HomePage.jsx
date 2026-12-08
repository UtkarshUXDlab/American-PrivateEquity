import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  CalendarPlus,
  ChevronRight,
  Clock,
  Compass,
  MessageSquarePlus,
  Phone,
} from 'lucide-react';
import { companyContent } from '../content/companyContent.js';
import { useAppState } from '../context/useAppState.js';

/**
 * Mobile-first Home Engagement Dashboard (route: /).
 * Opens directly without onboarding or user-purpose selection.
 */
export default function HomePage() {
  const { welcomeHeading, welcomeSubheading, announcements } =
    companyContent.home;
  const { inquiryDraft, savedItems, recentTopics, demoInquiries, demoMeetings } =
    useAppState();

  const recentTopicDetails = recentTopics
    .map((entry) => {
      const topic = companyContent.discoverTopics.find((t) => t.id === entry.id);
      return topic ? { ...topic, viewedAt: entry.viewedAt } : null;
    })
    .filter(Boolean)
    .slice(0, 2);

  const totalActivityCount =
    (inquiryDraft ? 1 : 0) + demoInquiries.length + demoMeetings.length;

  return (
    <div className="px-4 py-5 space-y-5">
      {/* Compact Welcome Header Card */}
      <section className="rounded-2xl bg-navy-900 text-white p-5 shadow-sm space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E3C687]">
          {companyContent.brand.name}
        </p>
        <h1 className="font-serif text-2xl font-bold leading-tight">
          {welcomeHeading}
        </h1>
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
          {welcomeSubheading}
        </p>
      </section>

      {/* Draft Resume Banner (only when a local inquiry draft exists) */}
      {inquiryDraft && (
        <Link
          to="/inquiry"
          className="flex items-center justify-between rounded-2xl bg-gold-100/80 border border-gold-500/40 px-4 py-3 shadow-2xs hover:bg-gold-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
        >
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-navy-900">
              Unfinished Inquiry Draft
            </p>
            <p className="text-[11px] text-slate-700">
              {inquiryDraft.category
                ? `Category: ${inquiryDraft.category}`
                : 'Tap to resume your saved draft'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900">
            <span>Resume</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </Link>
      )}

      {/* Contextual Quick Actions */}
      <section aria-label="Quick actions" className="space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-0.5">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <Link
            to="/discover"
            className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs hover:border-gold-500/60 transition-colors flex flex-col justify-between gap-3 min-h-[108px] focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 text-[#E3C687]">
              <Compass className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-navy-900">Explore APEG</p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Company &amp; approach
              </p>
            </div>
          </Link>

          <Link
            to="/inquiry"
            className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs hover:border-gold-500/60 transition-colors flex flex-col justify-between gap-3 min-h-[108px] focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E3C687] text-navy-950">
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-navy-900">Start Inquiry</p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Guided submission
              </p>
            </div>
          </Link>

          <Link
            to="/meeting"
            className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs hover:border-gold-500/60 transition-colors flex flex-col justify-between gap-3 min-h-[108px] focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-navy-900">Request Meeting</p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Preferred date &amp; time
              </p>
            </div>
          </Link>

          <Link
            to="/saved"
            className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs hover:border-gold-500/60 transition-colors flex flex-col justify-between gap-3 min-h-[108px] focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
          >
            <div className="flex items-center justify-between w-full">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
                <Bookmark className="h-4 w-4" aria-hidden="true" />
              </span>
              {savedItems.length > 0 && (
                <span className="rounded-full bg-navy-900 text-white text-[10px] font-semibold px-2 py-0.5">
                  {savedItems.length}
                </span>
              )}
            </div>
            <div>
              <p className="text-sm font-bold text-navy-900">Saved Content</p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Bookmarked topics
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Latest Company Updates (rendered only if approved announcements exist) */}
      {announcements.length > 0 && (
        <section aria-label="Latest company updates" className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-0.5">
            Latest Updates
          </h2>
          <div className="space-y-2">
            {announcements.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs"
              >
                <h3 className="text-sm font-bold text-navy-900">{item.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Content (shown when user has explored topics) */}
      {recentTopicDetails.length > 0 && (
        <section aria-label="Recently viewed" className="space-y-2.5">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Recently Viewed
            </h2>
            <Link
              to="/discover"
              className="text-xs font-semibold text-navy-900 hover:text-gold-600"
            >
              View all
            </Link>
          </div>
          <div className="space-y-2">
            {recentTopicDetails.map((topic) => (
              <Link
                key={topic.id}
                to={topic.route}
                className="flex items-center justify-between rounded-2xl bg-white border border-slate-200/80 px-4 py-3 shadow-xs hover:border-gold-500/60 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Clock className="h-4 w-4 text-gold-600 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-navy-900 truncate">
                      {topic.title}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {topic.category}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Quick Contact & Local Activity Summary Bar */}
      <section aria-label="Contact and activity shortcuts" className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <Link
          to="/contact"
          className="flex items-center justify-between rounded-2xl bg-white border border-slate-200/80 px-4 py-3.5 shadow-xs hover:border-gold-500/60 transition-colors"
        >
          <span className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-bold text-navy-900">
                Contact APEG
              </span>
              <span className="block text-[11px] text-slate-500">
                Call, directions &amp; share
              </span>
            </span>
          </span>
          <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
        </Link>

        <Link
          to="/activity"
          className="flex items-center justify-between rounded-2xl bg-white border border-slate-200/80 px-4 py-3.5 shadow-xs hover:border-gold-500/60 transition-colors"
        >
          <span className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-navy-900 font-bold text-xs">
              {totalActivityCount}
            </span>
            <span>
              <span className="block text-xs font-bold text-navy-900">
                My Activity
              </span>
              <span className="block text-[11px] text-slate-500">
                Drafts &amp; demo requests
              </span>
            </span>
          </span>
          <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
