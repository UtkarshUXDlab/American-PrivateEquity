import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS, SECONDARY_NAV_ITEMS } from '../config/navigation.js';
import { companyContent } from '../content/companyContent.js';

/**
 * Accessible slide-over navigation drawer inside the mobile app frame.
 * Closes on route selection, outside backdrop click, and Escape key.
 */
export default function MobileDrawer({ isOpen, onClose, returnFocusRef }) {
  const closeButtonRef = useRef(null);
  const { pathname } = useLocation();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (isOpen) {
        onClose();
      }
    }
  }, [pathname, isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        returnFocusRef?.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, returnFocusRef]);

  const handleCloseClick = () => {
    onClose();
    returnFocusRef?.current?.focus();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
      className="absolute inset-0 z-50 flex justify-end"
    >
      <div
        aria-hidden="true"
        onClick={handleCloseClick}
        className="absolute inset-0 bg-navy-950/50 backdrop-blur-[1px]"
      />

      <div className="relative z-10 w-72 max-w-[82%] h-full bg-white shadow-2xl flex flex-col">
        <div className="bg-navy-900 text-white px-4 h-16 flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wider uppercase">
            {companyContent.brand.name}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleCloseClick}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center h-10 w-10 rounded-lg text-white hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Drawer navigation" className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="space-y-1">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Main
            </p>
            {PRIMARY_NAV_ITEMS.map(({ to, label, end, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 min-h-[44px] rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>

          <div className="space-y-1 border-t border-slate-200 pt-4">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Actions &amp; Info
            </p>
            {SECONDARY_NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 min-h-[44px] rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
