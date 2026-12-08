import { NavLink } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS } from '../config/navigation.js';

/**
 * Horizontal navigation bar for tablet and desktop viewports (md and above).
 */
export default function DesktopNav() {
  return (
    <nav aria-label="Desktop navigation" className="hidden md:flex items-center gap-1.5">
      {PRIMARY_NAV_ITEMS.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              isActive
                ? 'bg-white/15 text-white'
                : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`
          }
        >
          {label}
        </NavLink>
      ))}
      <NavLink
        to="/inquiry"
        className={({ isActive }) =>
          `ml-2 px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
            isActive
              ? 'bg-gold-600 text-white'
              : 'bg-gold-500 text-navy-950 hover:bg-gold-600 hover:text-white'
          }`
        }
      >
        Send an Inquiry
      </NavLink>
    </nav>
  );
}
