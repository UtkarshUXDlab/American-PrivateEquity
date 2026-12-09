import { useCallback, useRef, useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import AppHeader from './AppHeader.jsx';
import MobileBottomNav from './MobileBottomNav.jsx';
import MobileDrawer from './MobileDrawer.jsx';
import BottomSheet from './BottomSheet.jsx';
import { ENGAGEMENT_ACTIONS } from '../config/navigation.js';

export default function AppShell() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const handleOpenDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const handleCloseDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const handleOpenQuickActions = useCallback(() => setIsQuickActionsOpen(true), []);
  const handleCloseQuickActions = useCallback(() => setIsQuickActionsOpen(false), []);

  return (
    <div className="app-viewport min-h-dvh bg-[#E9EDF2] sm:px-4 sm:py-5 flex justify-center">
      <div className="app-frame relative flex h-dvh w-full max-w-[430px] min-h-0 flex-col overflow-hidden bg-[#F8F7F4] text-slate-900 shadow-[0_18px_55px_rgba(11,31,58,0.12)] sm:h-[min(900px,calc(100dvh-2.5rem))] sm:rounded-[2rem] sm:border sm:border-white">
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

        <main className="app-content min-h-0 flex-1 overflow-y-auto overscroll-y-contain">
          <Outlet />
        </main>

        <MobileBottomNav />

        <BottomSheet
          isOpen={isQuickActionsOpen}
          onClose={handleCloseQuickActions}
          title="Connect with APEG"
        >
          <div className="space-y-2.5">
            {ENGAGEMENT_ACTIONS.map(({ to, label, description, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={handleCloseQuickActions}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 transition-colors hover:border-gold-500/60 hover:bg-gold-100/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-[#E3C687]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-navy-900">{label}</span>
                    <span className="block text-xs text-slate-600">{description}</span>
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
