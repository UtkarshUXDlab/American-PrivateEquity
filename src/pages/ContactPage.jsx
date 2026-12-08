import { ArrowRight } from 'lucide-react';
import { companyContent } from '../content/companyContent.js';
import ContactCard from '../components/ContactCard.jsx';
import ActionLink from '../components/ActionLink.jsx';

/**
 * Contact Us screen (route: /contact).
 * Renders verified contact details and actions via ContactCard (FR-02, FR-04, FR-11).
 */
export default function ContactPage() {
  const { heading, intro, address, phone, email } = companyContent.contact;

  return (
    <div className="px-4 py-5 space-y-4">
      <section className="space-y-2">
        <h1 className="font-serif text-2xl font-bold text-navy-900">{heading}</h1>
        <p className="text-sm text-slate-700 leading-relaxed">{intro}</p>
      </section>

      <ContactCard address={address} phone={phone} email={email} />

      <section aria-label="Inquiry link" className="pt-1">
        <ActionLink to="/inquiry" variant="gold">
          <span>Send an Inquiry</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ActionLink>
      </section>
    </div>
  );
}
