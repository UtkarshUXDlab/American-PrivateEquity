import { ArrowRight } from 'lucide-react';
import { companyContent } from '../content/companyContent.js';
import ContactCard from '../components/ContactCard.jsx';
import ActionLink from '../components/ActionLink.jsx';

/**
 * Action-oriented Contact Us screen (route: /contact).
 */
export default function ContactPage() {
  const { heading, intro, address, phone, email } = companyContent.contact;

  return (
    <div className="px-4 py-5 space-y-4">
      <section className="space-y-1.5">
        <h1 className="font-serif text-2xl font-bold text-navy-900">{heading}</h1>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{intro}</p>
      </section>

      <ContactCard address={address} phone={phone} email={email} />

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
