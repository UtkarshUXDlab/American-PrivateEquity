import { useCallback, useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import AppHeader from './AppHeader.jsx';
import MobileBottomNav from './MobileBottomNav.jsx';
import MobileDrawer from './MobileDrawer.jsx';

/**
 * Shared mobile-app shell matching the Page 19 specification mockup.
 * Renders full-bleed on mobile devices and as a centered mobile-app frame
 * on wider desktop screens.
 */
export default function AppShell() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const handleOpenDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const handleCloseDrawer = useCallback(() => setIsDrawerOpen(false), []);

  return (
    <div className="min-h-screen bg-slate-200/80 sm:py-6 sm:px-4 flex justify-center items-start">
      <div className="relative w-full max-w-[430px] min-h-screen sm:min-h-[820px] bg-[#F8F6F2] text-slate-900 flex flex-col sm:rounded-[2rem] sm:shadow-2xl sm:border sm:border-slate-300/80 overflow-hidden">
        <AppHeader
          isDrawerOpen={isDrawerOpen}
          onOpenDrawer={handleOpenDrawer}
          menuButtonRef={menuButtonRef}
        />

        <MobileDrawer
          isOpen={isDrawerOpen}
          onClose={handleCloseDrawer}
          returnFocusRef={menuButtonRef}
        />

        <main className="flex-1 flex flex-col">
          <Outlet />
        </main>

        <MobileBottomNav />
      </div>
    </div>
  );
}
