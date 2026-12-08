import { Link } from 'react-router-dom';

/**
 * Fallback view for unknown routes (route: *).
 */
export default function NotFoundPage() {
  return (
    <section className="space-y-4 py-8">
      <h1 className="text-2xl font-bold text-navy-900">Page Not Found</h1>
      <p className="text-slate-600">
        The requested page could not be found.
      </p>
      <Link
        to="/"
        className="inline-flex items-center px-4 py-2 rounded-md bg-navy-900 text-white text-sm font-medium hover:bg-navy-800 transition-colors"
      >
        Return to Home
      </Link>
    </section>
  );
}
