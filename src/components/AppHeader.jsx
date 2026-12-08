import { Link } from 'react-router-dom';
import { Menu, Plus } from 'lucide-react';

/**
 * Top navy application header inside the mobile app frame.
 */
export default function AppHeader({
  isDrawerOpen,
  onOpenDrawer,
  onOpenQuickActions,
  menuButtonRef,
}) {
  return (
    <header className="sticky top-0 z-30 bg-navy-900 text-white shadow-sm shrink-0">
      <div className="px-4 h-16 flex items-center justify-between gap-2">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-md py-1 min-w-0"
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
          <span className="flex flex-col leading-none truncate">
            <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-200">
              American
            </span>
            <span className="mt-0.5 text-[11px] font-bold tracking-[0.08em] uppercase text-white truncate">
              Private Equity Group
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenQuickActions}
            aria-label="Open quick engagement actions"
            className="inline-flex items-center gap-1 rounded-full bg-[#E3C687] px-3 py-1.5 text-xs font-semibold text-navy-950 shadow-xs hover:bg-gold-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inquire</span>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex items-center justify-center h-9 w-9 rounded-lg text-white hover:bg-navy-800 active:bg-navy-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
