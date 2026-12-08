import { useEffect } from 'react';
import { ArrowRight, BarChart3, Calendar, Layers } from 'lucide-react';
import { companyContent } from '../content/companyContent.js';
import { useAppState } from '../context/useAppState.js';
import ActionLink from '../components/ActionLink.jsx';
import BookmarkButton from '../components/BookmarkButton.jsx';

const PILLAR_ICONS = {
  'asset-classes': Layers,
  'long-term': Calendar,
  'value-creation': BarChart3,
};

/**
 * Investment Strategy screen (route: /strategy).
 */
export default function StrategyPage() {
  const { heading, intro, pillars } = companyContent.strategy;
  const { isTopicSaved, toggleSavedTopic, recordRecentTopic } = useAppState();

  useEffect(() => {
    recordRecentTopic('asset-classes');
  }, [recordRecentTopic]);

  return (
    <div className="px-4 py-5 space-y-4">
      <section className="space-y-2">
        <h1 className="font-serif text-2xl font-bold text-navy-900">{heading}</h1>
        <p className="text-sm text-slate-700 leading-relaxed">{intro}</p>
      </section>

      <section aria-label="Strategy pillars" className="space-y-3">
        {pillars.map((pillar) => {
          const Icon = PILLAR_ICONS[pillar.id] ?? Layers;
          return (
            <article
              key={pillar.id}
              className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-0.5">
                  <h2 className="text-sm font-bold text-navy-900">
                    {pillar.title}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>

              <BookmarkButton
                isSaved={isTopicSaved(pillar.id)}
                onToggle={() => toggleSavedTopic(pillar.id)}
                title={pillar.title}
              />
            </article>
          );
        })}
      </section>

      <section aria-label="Next steps" className="pt-2 space-y-2.5">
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
