import { Info } from 'lucide-react';

/**
 * Reusable placeholder layout for legal screens matching Page 19 (FR-14).
 */
export default function LegalPlaceholderView({
  heading,
  statusTitle,
  statusDescription,
  noticeText,
  icon: Icon,
}) {
  return (
    <div className="px-4 py-5 space-y-4">
      <h1 className="font-serif text-2xl font-bold text-navy-900">{heading}</h1>

      <section
        aria-label={`${heading} status`}
        className="rounded-2xl bg-gold-100/55 border border-gold-500/20 px-5 py-8 text-center space-y-3"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-gold-600 shadow-2xs mx-auto">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="font-serif text-lg font-bold text-navy-900 leading-snug">
          {statusTitle}
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-xs mx-auto">
          {statusDescription}
        </p>
      </section>

      <aside className="rounded-2xl bg-gold-100/45 border border-gold-500/20 px-4 py-3.5 flex items-start gap-3 text-xs text-slate-700">
        <Info className="h-4 w-4 shrink-0 text-gold-600 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">{noticeText}</p>
      </aside>
    </div>
  );
}
