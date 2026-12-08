import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  goldPill:
    'inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-xs font-semibold text-navy-950 shadow-sm hover:bg-gold-600 hover:text-white transition-colors',
  gold:
    'w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-3 text-sm font-semibold text-navy-950 shadow-xs hover:bg-gold-600 hover:text-white transition-colors',
  navy:
    'w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white shadow-xs hover:bg-navy-800 transition-colors',
  outline:
    'w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold-100/50 border border-gold-500/40 px-4 py-3 text-sm font-semibold text-navy-900 hover:bg-gold-100 transition-colors',
};

/**
 * Reusable internal navigation CTA powered by React Router Link (FR-04).
 */
export default function ActionLink({
  to,
  variant = 'navy',
  className = '',
  children,
}) {
  return (
    <Link
      to={to}
      className={`${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.navy} focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${className}`}
    >
      {children}
    </Link>
  );
}
