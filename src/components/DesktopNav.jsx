import { NavLink } from 'react-router-dom';
import { MessageSquarePlus } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../config/navigation.js';

/**
 * Horizontal navigation bar for tablet and desktop viewports (md and above).
 */
export default function DesktopNav() {
  return (
    <nav aria-label="Desktop navigation" className="hidden md:flex items-center gap-1">
      {PRIMARY_NAV_ITEMS.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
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
          `ml-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            isActive
              ? 'bg-gold-600 text-white'
              : 'bg-[#E3C687] text-navy-950 hover:bg-gold-500 hover:text-white'
          }`
        }
      >
        <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
        <span>New Inquiry</span>
      </NavLink>
    </nav>
  );
}
