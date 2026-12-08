import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { buildDirectionsUrl } from '../utils/directions.js';
import { companyContent } from '../content/companyContent.js';

/**
 * Action-oriented ContactCard (Section 9, FR-11, FR-12, FR-13).
 * Supports tap-to-call, external directions, copy address, and share contact details.
 */
export default function ContactCard({ address, phone, email }) {
  const [feedback, setFeedback] = useState('');

  const hasVerifiedAddress = Boolean(address?.verified && address?.full);
  const hasVerifiedPhone = Boolean(phone?.verified && phone?.tel);
  const hasVerifiedEmail = Boolean(email?.verified && email?.address);
  const directionsUrl = hasVerifiedAddress
    ? buildDirectionsUrl(address.full)
    : null;

  const showTempFeedback = (message) => {
    setFeedback(message);
    setTimeout(() => setFeedback(''), 2500);
  };

  const handleCopyAddress = async () => {
    if (!hasVerifiedAddress) return;
    try {
      await navigator.clipboard.writeText(address.full);
      showTempFeedback('Office address copied to clipboard.');
    } catch {
      showTempFeedback('Copy not supported. You can select the address text above.');
    }
  };

  const handleShareContact = async () => {
    const shareText = [
      companyContent.brand.name,
      hasVerifiedAddress ? `Address: ${address.full}` : null,
      hasVerifiedPhone ? `Phone: ${phone.display}` : null,
      hasVerifiedEmail ? `Email: ${email.address}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      if (navigator.share) {
        await navigator.share({
          title: companyContent.brand.name,
          text: shareText,
        });
        return;
      }
      await navigator.clipboard.writeText(shareText);
      showTempFeedback('Contact details copied for sharing.');
    } catch {
      // User cancelled share or clipboard unavailable.
    }
  };

  return (
    <div className="space-y-4">
      <section
        aria-label="Verified contact details"
        className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs space-y-4"
      >
        {hasVerifiedAddress && (
          <div className="flex items-start justify-between gap-3">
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

            <button
              type="button"
              onClick={handleCopyAddress}
              aria-label="Copy office address"
              className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-200 px-2.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
            >
              <Copy className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
              <span>Copy</span>
            </button>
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

      {feedback && (
        <div
          role="status"
          className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 flex items-center gap-2 text-xs font-medium text-emerald-900"
        >
          <Check className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {/* User-initiated contact actions */}
      <div className="space-y-2.5">
        {hasVerifiedPhone && (
          <a
            href={`tel:${phone.tel}`}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white shadow-xs hover:bg-navy-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        )}

        <div className="grid grid-cols-2 gap-2.5">
          {directionsUrl && (
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold-100/60 border border-gold-500/40 px-3 py-2.5 text-xs font-semibold text-navy-900 hover:bg-gold-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <MapPin className="h-4 w-4 text-gold-600" aria-hidden="true" />
              <span>Directions</span>
            </a>
          )}

          <button
            type="button"
            onClick={handleShareContact}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-300 px-3 py-2.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
          >
            <Share2 className="h-4 w-4 text-gold-600" aria-hidden="true" />
            <span>Share Contact</span>
          </button>
        </div>

        {hasVerifiedEmail && (
          <a
            href={`mailto:${email.address}`}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 shadow-xs hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <Mail className="h-4 w-4 text-gold-600" aria-hidden="true" />
            <span>Email Us</span>
          </a>
        )}
      </div>
    </div>
  );
}
