import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { companyContent } from '../content/companyContent.js';
import { useAppState } from '../context/useAppState.js';
import ActionLink from '../components/ActionLink.jsx';
import BookmarkButton from '../components/BookmarkButton.jsx';
import heroBuildingImg from '../assets/hero-building.jpg';

/**
 * About Us screen (route: /about).
 */
export default function AboutPage() {
  const { heading, overview, focusHeading, focusBody } = companyContent.about;
  const { isTopicSaved, toggleSavedTopic, recordRecentTopic } = useAppState();

  useEffect(() => {
    recordRecentTopic('company-overview');
  }, [recordRecentTopic]);

  return (
    <div className="px-4 py-5 space-y-5">
      <section className="space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <h1 className="font-serif text-2xl font-bold text-navy-900">
            {heading}
          </h1>
          <BookmarkButton
            isSaved={isTopicSaved('company-overview')}
            onToggle={() => toggleSavedTopic('company-overview')}
            title="About American Private Equity Group"
          />
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{overview}</p>
      </section>

      <div
        aria-hidden="true"
        className="relative h-36 rounded-2xl overflow-hidden shadow-sm"
      >
        <img
          src={heroBuildingImg}
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      <section className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs space-y-2">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-serif text-lg font-bold text-navy-900">
            {focusHeading}
          </h2>
          <BookmarkButton
            isSaved={isTopicSaved('our-focus')}
            onToggle={() => toggleSavedTopic('our-focus')}
            title={focusHeading}
          />
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{focusBody}</p>
      </section>

      <section aria-label="Next steps" className="pt-1 space-y-2.5">
        <ActionLink to="/inquiry" variant="gold">
          <span>Send an Inquiry</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ActionLink>
        <ActionLink to="/meeting" variant="outline">
          <span>Request a Meeting</span>
        </ActionLink>
      </section>
    </div>
  );
}
