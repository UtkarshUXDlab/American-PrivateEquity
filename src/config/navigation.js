import { Home, Info, Layers, Phone, Mail, Shield, FileText } from 'lucide-react';

/**
 * Primary navigation items shown in MobileBottomNav and DesktopNav.
 */
export const PRIMARY_NAV_ITEMS = [
  { to: '/', label: 'Home', end: true, icon: Home },
  { to: '/about', label: 'About', end: false, icon: Info },
  { to: '/strategy', label: 'Strategy', end: false, icon: Layers },
  { to: '/contact', label: 'Contact', end: false, icon: Phone },
];

/**
 * Secondary navigation items shown in MobileDrawer and desktop footer/CTA.
 */
export const SECONDARY_NAV_ITEMS = [
  { to: '/inquiry', label: 'Send an Inquiry', icon: Mail },
  { to: '/privacy', label: 'Privacy Policy', icon: Shield },
  { to: '/terms', label: 'Terms & Conditions', icon: FileText },
];
