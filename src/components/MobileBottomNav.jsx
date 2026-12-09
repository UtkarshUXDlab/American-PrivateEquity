import { NavLink } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS } from '../config/navigation.js';

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Primary bottom navigation"
      className="z-30 shrink-0 border-t border-slate-200/80 bg-white/95 px-2 pt-2 pb-[max(0.55rem,env(safe-area-inset-bottom))] shadow-[0_-5px_20px_rgba(11,31,58,0.045)] backdrop-blur"
    >
      <div className="grid grid-cols-4 gap-1">
        {PRIMARY_NAV_ITEMS.map(({ to, label, end, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-[10px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 ${
                isActive ? 'font-bold text-navy-900' : 'font-medium text-slate-500 hover:text-navy-900'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute top-0 h-0.5 w-7 rounded-full bg-gold-500" />}
                <Icon className={`h-[19px] w-[19px] ${isActive ? 'text-gold-600' : ''}`} aria-hidden="true" />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
