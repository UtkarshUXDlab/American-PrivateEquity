import {
  Activity,
  Bookmark,
  CalendarPlus,
  Compass,
  FileText,
  Home,
  MessageSquarePlus,
  Phone,
  Shield,
  User,
} from 'lucide-react';

/**
 * Primary mobile bottom navigation destinations (Section 10):
 * 1. Home, 2. Discover, 3. Activity, 4. Profile.
 */
export const PRIMARY_NAV_ITEMS = [
  { to: '/', label: 'Home', end: true, icon: Home },
  { to: '/discover', label: 'Discover', end: false, icon: Compass },
  { to: '/activity', label: 'Activity', end: false, icon: Activity },
  { to: '/profile', label: 'Profile', end: false, icon: User },
];

/**
 * Contextual quick-engagement actions (opened via header/floating action or bottom sheet).
 */
export const ENGAGEMENT_ACTIONS = [
  {
    to: '/inquiry',
    label: 'Start an Inquiry',
    description: 'Guided multi-step inquiry workflow',
    icon: MessageSquarePlus,
  },
  {
    to: '/meeting',
    label: 'Request a Meeting',
    description: 'Submit a demo meeting request',
    icon: CalendarPlus,
  },
  {
    to: '/contact',
    label: 'Quick Contact',
    description: 'Call, directions, or share details',
    icon: Phone,
  },
];

/**
 * Secondary navigation items shown in drawer / profile / desktop.
 */
export const SECONDARY_NAV_ITEMS = [
  { to: '/inquiry', label: 'Start an Inquiry', icon: MessageSquarePlus },
  { to: '/meeting', label: 'Request a Meeting', icon: CalendarPlus },
  { to: '/saved', label: 'Saved Content', icon: Bookmark },
  { to: '/contact', label: 'Contact Us', icon: Phone },
  { to: '/privacy', label: 'Privacy Policy', icon: Shield },
  { to: '/terms', label: 'Terms & Conditions', icon: FileText },
];
