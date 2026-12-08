import { NavLink } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS } from '../config/navigation.js';

/**
 * Persistent bottom tab bar matching the Page 19 mobile app mockup:
 * dark navy pill around the active tab icon with label underneath.
 */
export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Primary bottom navigation"
      className="sticky bottom-0 z-30 bg-white border-t border-slate-200/90 px-2 py-2 shrink-0"
    >
      <div className="grid grid-cols-4 gap-1">
        {PRIMARY_NAV_ITEMS.map(({ to, label, end, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-1 text-[11px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 rounded-xl ${
                isActive
                  ? 'text-navy-900 font-semibold'
                  : 'text-slate-500 font-medium hover:text-navy-900'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 transition-colors ${
                    isActive ? 'bg-navy-900 text-white shadow-xs' : 'bg-transparent'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                </span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
