import { Mail, MapPin, Phone } from 'lucide-react';
import { buildDirectionsUrl } from '../utils/directions.js';

/**
 * ContactCard renders verified company contact details and conditional
 * user-initiated actions (FR-11, FR-12, FR-13).
 */
export default function ContactCard({ address, phone, email }) {
  const hasVerifiedAddress = Boolean(address?.verified && address?.full);
  const hasVerifiedPhone = Boolean(phone?.verified && phone?.tel);
  const hasVerifiedEmail = Boolean(email?.verified && email?.address);
  const directionsUrl = hasVerifiedAddress
    ? buildDirectionsUrl(address.full)
    : null;

  return (
    <div className="space-y-4">
      <section
        aria-label="Verified contact details"
        className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs space-y-4"
      >
        {hasVerifiedAddress && (
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xs font-bold text-navy-900">
                Office Address
              </h2>
              <p className="mt-0.5 text-xs text-slate-700 select-all">
                {address.line1}
              </p>
              <p className="text-xs text-slate-700 select-all">
                {address.cityStateZip}
              </p>
            </div>
          </div>
        )}

        {hasVerifiedPhone && (
          <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xs font-bold text-navy-900">Phone</h2>
              <p className="mt-0.5 text-xs text-slate-700 select-all">
                {phone.display}
              </p>
            </div>
          </div>
        )}

        {hasVerifiedEmail && (
          <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xs font-bold text-navy-900">Email</h2>
              <p className="mt-0.5 text-xs text-slate-700 select-all">
                {email.address}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* User-initiated contact actions */}
      <div className="space-y-2.5">
        {hasVerifiedPhone && (
          <a
            href={`tel:${phone.tel}`}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white shadow-xs hover:bg-navy-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        )}

        {directionsUrl && (
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold-100/50 border border-gold-500/50 px-4 py-3 text-sm font-semibold text-navy-900 shadow-2xs hover:bg-gold-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <MapPin className="h-4 w-4 text-gold-600" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
        )}

        {hasVerifiedEmail && (
          <a
            href={`mailto:${email.address}`}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-300 px-4 py-3 text-sm font-semibold text-navy-900 shadow-xs hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <Mail className="h-4 w-4 text-gold-600" aria-hidden="true" />
            <span>Email Us</span>
          </a>
        )}
      </div>
    </div>
  );
}
