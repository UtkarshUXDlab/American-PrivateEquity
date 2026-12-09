import {
  Activity,
  Compass,
  Home,
  MessageCircle,
  Settings,
} from 'lucide-react';

/**
 * Primary mobile app destinations.
 * Connect opens the inquiry workflow; Settings contains secondary preferences.
 */
export const PRIMARY_NAV_ITEMS = [
  { to: '/', label: 'Home', end: true, icon: Home },
  { to: '/discover', label: 'Explore', end: false, icon: Compass },
  { to: '/inquiry', label: 'Connect', end: false, icon: MessageCircle },
  { to: '/activity', label: 'My Requests', end: false, icon: Activity },
];

export const ENGAGEMENT_ACTIONS = [
  {
    to: '/inquiry',
    label: 'Start an Inquiry',
    description: 'Send a business inquiry',
    icon: MessageCircle,
  },
  {
    to: '/meeting',
    label: 'Request a Meeting',
    description: 'Share your preferred date and time',
    icon: Activity,
  },
  {
    to: '/contact',
    label: 'Contact APEG',
    description: 'Call, directions, or share details',
    icon: Settings,
  },
];

export const SECONDARY_NAV_ITEMS = [
  { to: '/profile', label: 'Settings', icon: Settings },
  { to: '/meeting', label: 'Request a Meeting', icon: Activity },
  { to: '/saved', label: 'Saved Content', icon: Compass },
  { to: '/contact', label: 'Contact Us', icon: MessageCircle },
];
