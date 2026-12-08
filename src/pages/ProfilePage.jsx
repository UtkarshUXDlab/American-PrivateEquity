import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  ChevronRight,
  FileText,
  Phone,
  Shield,
  Smartphone,
  Trash2,
} from 'lucide-react';
import { useAppState } from '../context/useAppState.js';
import { companyContent } from '../content/companyContent.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';

/**
 * Profile & App Settings screen (route: /profile).
 * Contains basic app preferences, Saved Content shortcut, Contact,
 * Privacy Policy, and Terms & Conditions (no onboarding/user-purpose settings).
 */
export default function ProfilePage() {
  const { savedItems, preferences, updatePreferences, clearAllLocalData } =
    useAppState();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  return (
    <div className="px-4 py-5 space-y-5">
      <section className="space-y-1">
        <h1 className="font-serif text-2xl font-bold text-navy-900">Profile</h1>
        <p className="text-xs sm:text-sm text-slate-600">
          {companyContent.brand.name} &middot; Mobile Engagement App
        </p>
      </section>

      {/* Shortcuts */}
      <section aria-label="Shortcuts" className="rounded-2xl bg-white border border-slate-200/80 divide-y divide-slate-100 shadow-xs overflow-hidden">
        <Link
          to="/saved"
          className="flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 transition-colors"
        >
          <span className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
              <Bookmark className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold text-navy-900">
                Saved Content
              </span>
              <span className="block text-[11px] text-slate-500">
                {savedItems.length} bookmarked{' '}
                {savedItems.length === 1 ? 'item' : 'items'}
              </span>
            </span>
          </span>
          <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
        </Link>

        <Link
          to="/contact"
          className="flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 transition-colors"
        >
          <span className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold text-navy-900">
                Contact Information
              </span>
              <span className="block text-[11px] text-slate-500">
                Verified office address &amp; phone
              </span>
            </span>
          </span>
          <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
        </Link>
      </section>

      {/* Basic App Preferences */}
      <section aria-label="App preferences" className="space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-0.5">
          Preferences
        </h2>
        <div className="rounded-2xl bg-white border border-slate-200/80 divide-y divide-slate-100 shadow-xs">
          <div className="flex items-center justify-between px-4 py-3.5 gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-navy-900">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-navy-900">
                  Haptic Feedback
                </p>
                <p className="text-[11px] text-slate-500">
                  Subtle touch feedback when supported by device
                </p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={preferences.hapticsEnabled}
              aria-label="Toggle haptic feedback"
              onClick={() =>
                updatePreferences({ hapticsEnabled: !preferences.hapticsEnabled })
              }
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 ${
                preferences.hapticsEnabled ? 'bg-navy-900' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  preferences.hapticsEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowClearConfirm(true)}
            className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-red-50/50 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-700">
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-red-700">
                  Clear Local App Data
                </span>
                <span className="block text-[11px] text-slate-500">
                  Remove drafts, demo requests &amp; bookmarks
                </span>
              </span>
            </span>
          </button>
        </div>
      </section>

      {/* Legal Placeholders */}
      <section aria-label="Legal documents" className="space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-0.5">
          Legal
        </h2>
        <div className="rounded-2xl bg-white border border-slate-200/80 divide-y divide-slate-100 shadow-xs overflow-hidden">
          <Link
            to="/privacy"
            className="flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 transition-colors"
          >
            <span className="flex items-center gap-3">
              <Shield className="h-4 w-4 text-gold-600" aria-hidden="true" />
              <span className="text-sm font-semibold text-navy-900">
                Privacy Policy
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </Link>

          <Link
            to="/terms"
            className="flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 transition-colors"
          >
            <span className="flex items-center gap-3">
              <FileText className="h-4 w-4 text-gold-600" aria-hidden="true" />
              <span className="text-sm font-semibold text-navy-900">
                Terms &amp; Conditions
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ConfirmDialog
        isOpen={showClearConfirm}
        title="Clear All Local Data?"
        message="This removes saved drafts, demo inquiries, demo meeting requests, recent views, and saved content from this device."
        confirmLabel="Clear Data"
        onConfirm={() => {
          clearAllLocalData();
          setShowClearConfirm(false);
        }}
        onCancel={() => setShowClearConfirm(false)}
      />
    </div>
  );
}
