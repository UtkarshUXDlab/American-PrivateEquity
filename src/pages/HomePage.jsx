import { Link } from 'react-router-dom';
import { ArrowRight, Info, Layers } from 'lucide-react';
import { companyContent } from '../content/companyContent.js';
import heroBuildingImg from '../assets/hero-building.jpg';

const HIGHLIGHT_ICONS = {
  about: Info,
  strategy: Layers,
};

/**
 * Home screen (route: /).
 * Matches the Page 19 Home screen mockup: full-bleed architectural hero
 * with champagne-gold pill CTA and 2-column About / Strategy cards.
 */
export default function HomePage() {
  const { hero, highlights } = companyContent.home;

  return (
    <div className="flex-1 flex flex-col">
      {/* Full-bleed architectural hero banner */}
      <section
        className="relative overflow-hidden bg-navy-950 text-white px-5 py-10 min-h-[340px] flex flex-col justify-center"
      >
        <img
          src={heroBuildingImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/65 to-navy-950/25"
        />

        <div className="relative z-10 max-w-[300px] space-y-3.5">
          <h1 className="font-serif text-[28px] font-bold leading-[1.15] tracking-tight drop-shadow-xs">
            {hero.headline}
          </h1>
          <p className="text-[13px] text-slate-100 leading-relaxed drop-shadow-xs">
            {hero.subheadline}
          </p>
          <div className="pt-2">
            <Link
              to={hero.ctaTo}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E3C687] px-5 py-2.5 text-xs font-semibold text-navy-950 shadow-sm hover:bg-[#d4b26a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{hero.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2-column About Us & Investment Strategy cards */}
      <section
        aria-label="Explore primary sections"
        className="px-4 py-4 grid grid-cols-2 gap-3"
      >
        {highlights.map((item) => {
          const Icon = HIGHLIGHT_ICONS[item.id] ?? Info;
          const isAbout = item.id === 'about';
          return (
            <Link
              key={item.id}
              to={item.to}
              className="group rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-xs hover:border-gold-500/60 hover:shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full mt-0.5 ${
                    isAbout
                      ? 'bg-gold-500 text-white'
                      : 'bg-gold-100 text-gold-600'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <h2 className="text-[13px] font-bold text-navy-900 leading-tight group-hover:text-gold-600 transition-colors">
                  {item.title}
                </h2>
              </div>
              <p className="mt-2 text-[11px] text-slate-600 leading-snug">
                {item.description}
              </p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
