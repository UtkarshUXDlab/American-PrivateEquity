import { ArrowRight } from 'lucide-react';
import { companyContent } from '../content/companyContent.js';
import ActionLink from '../components/ActionLink.jsx';
import heroBuildingImg from '../assets/hero-building.jpg';

/**
 * About Us screen (route: /about).
 * Matches the Page 19 mobile app mockup.
 */
export default function AboutPage() {
  const { heading, overview, focusHeading, focusBody } = companyContent.about;

  return (
    <div className="px-4 py-5 space-y-5">
      <section className="space-y-2.5">
        <h1 className="font-serif text-2xl font-bold text-navy-900">{heading}</h1>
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

      <section className="space-y-1.5">
        <h2 className="font-serif text-lg font-bold text-navy-900">
          {focusHeading}
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed">{focusBody}</p>
      </section>

      <section aria-label="Next steps" className="pt-2 space-y-2.5">
        <ActionLink to="/inquiry" variant="gold">
          <span>Send an Inquiry</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ActionLink>
        <ActionLink to="/contact" variant="outline">
          <span>Contact Us</span>
        </ActionLink>
      </section>
    </div>
  );
}
