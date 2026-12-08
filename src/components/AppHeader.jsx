import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';

/**
 * Top navy application header matching the Page 19 specification mockup:
 * geometric gold emblem, stacked company title, and menu drawer trigger.
 */
export default function AppHeader({ isDrawerOpen, onOpenDrawer, menuButtonRef }) {
  return (
    <header className="sticky top-0 z-30 bg-navy-900 text-white shadow-sm shrink-0">
      <div className="px-4 h-16 flex items-center justify-between gap-3">
        <Link
          to="/"
          className="flex items-center gap-3 text-white hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-md py-1"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 36 32"
            className="h-7 w-8 shrink-0"
            fill="none"
          >
            <polygon points="18,2 34,29 2,29" fill="#B8924A" />
            <polygon points="18,9 28,29 8,29" fill="#0B1F3A" opacity="0.35" />
            <polygon points="18,14 25,29 11,29" fill="#E4C687" />
          </svg>
          <span className="flex flex-col leading-none">
            <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-200">
              American
            </span>
            <span className="mt-0.5 text-xs font-bold tracking-[0.08em] uppercase text-white">
              Private Equity Group
            </span>
          </span>
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={onOpenDrawer}
          aria-label="Open navigation menu"
          aria-expanded={isDrawerOpen}
          aria-controls="mobile-navigation-drawer"
          className="inline-flex items-center justify-center h-10 w-10 rounded-lg text-white hover:bg-navy-800 active:bg-navy-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
