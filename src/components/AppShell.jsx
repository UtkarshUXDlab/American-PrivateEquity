import { useCallback, useRef, useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import AppHeader from './AppHeader.jsx';
import MobileBottomNav from './MobileBottomNav.jsx';
import MobileDrawer from './MobileDrawer.jsx';
import BottomSheet from './BottomSheet.jsx';
import { ENGAGEMENT_ACTIONS } from '../config/navigation.js';

/**
 * Shared mobile-app frame shell.
 * Full-bleed on mobile viewports and framed as a centered mobile app device
 * on tablet/desktop viewports.
 */
export default function AppShell() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const handleOpenDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const handleCloseDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const handleOpenQuickActions = useCallback(
    () => setIsQuickActionsOpen(true),
    []
  );
  const handleCloseQuickActions = useCallback(
    () => setIsQuickActionsOpen(false),
    []
  );

  return (
    <div className="min-h-screen bg-[#DCE3EC] sm:py-6 sm:px-4 flex justify-center items-center">
      <div className="relative w-full max-w-[410px] min-h-screen sm:min-h-[820px] sm:h-[844px] bg-[#F8F6F2] text-slate-900 flex flex-col sm:rounded-[2.75rem] sm:border-[10px] sm:border-[#111827] sm:shadow-[0_24px_60px_rgba(11,31,58,0.28)] overflow-hidden">
        <AppHeader
          isDrawerOpen={isDrawerOpen}
          onOpenDrawer={handleOpenDrawer}
          onOpenQuickActions={handleOpenQuickActions}
          menuButtonRef={menuButtonRef}
        />

        <MobileDrawer
          isOpen={isDrawerOpen}
          onClose={handleCloseDrawer}
          returnFocusRef={menuButtonRef}
        />

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>

        <MobileBottomNav />

        <BottomSheet
          isOpen={isQuickActionsOpen}
          onClose={handleCloseQuickActions}
          title="Engage with APEG"
        >
          <div className="space-y-2.5">
            {ENGAGEMENT_ACTIONS.map(({ to, label, description, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={handleCloseQuickActions}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 hover:border-gold-500/60 hover:bg-gold-100/30 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-[#E3C687]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-navy-900">
                      {label}
                    </span>
                    <span className="block text-xs text-slate-600">
                      {description}
                    </span>
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </BottomSheet>
      </div>
    </div>
  );
}
