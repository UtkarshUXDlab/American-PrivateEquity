import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ChevronRight, Layers } from 'lucide-react';
import { companyContent } from '../content/companyContent.js';
import { useAppState } from '../context/useAppState.js';
import BookmarkButton from '../components/BookmarkButton.jsx';
import ActionLink from '../components/ActionLink.jsx';

const CATEGORIES = ['All', 'Company Information', 'Investment Approach'];

/**
 * Discover screen (route: /discover).
 * Presents approved APEG company overview and investment approach topics
 * with local bookmarking and direct engagement actions.
 */
export default function DiscoverPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { isTopicSaved, toggleSavedTopic, recordRecentTopic } = useAppState();

  const filteredTopics =
    selectedCategory === 'All'
      ? companyContent.discoverTopics
      : companyContent.discoverTopics.filter(
          (topic) => topic.category === selectedCategory
        );

  return (
    <div className="px-4 py-5 space-y-5">
      <section className="space-y-1.5">
        <h1 className="font-serif text-2xl font-bold text-navy-900">Discover</h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Explore approved information about {companyContent.brand.name} and our long-term investment approach.
        </p>
      </section>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter approved topics"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 cursor-pointer ${
                isSelected
                  ? 'bg-navy-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-gold-500/60'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Approved Content Cards */}
      <section aria-label="Approved company topics" className="space-y-3">
        {filteredTopics.map((topic) => {
          const isCompanyInfo = topic.category === 'Company Information';
          const Icon = isCompanyInfo ? Building2 : Layers;
          const saved = isTopicSaved(topic.id);

          return (
            <article
              key={topic.id}
              className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600 mt-0.5">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                      {topic.category}
                    </p>
                    <h2 className="text-sm font-bold text-navy-900 mt-0.5">
                      {topic.title}
                    </h2>
                  </div>
                </div>

                <BookmarkButton
                  isSaved={saved}
                  onToggle={() => toggleSavedTopic(topic.id)}
                  title={topic.title}
                />
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {topic.summary}
              </p>

              <div className="pt-1 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to={topic.route}
                  onClick={() => recordRecentTopic(topic.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-gold-600 transition-colors"
                >
                  <span>Read full section</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      {/* Engagement Actions */}
      <section aria-label="Engagement actions" className="pt-1 space-y-2.5">
        <ActionLink to="/inquiry" variant="gold">
          <span>Start an Inquiry</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ActionLink>
        <ActionLink to="/meeting" variant="outline">
          <span>Request a Meeting</span>
        </ActionLink>
      </section>
    </div>
  );
}
