import { ShieldCheck } from 'lucide-react';
import LegalPlaceholderView from '../components/LegalPlaceholderView.jsx';
import { LEGAL_PLACEHOLDERS } from '../content/legalPlaceholders.js';

/**
 * Privacy Policy screen (route: /privacy).
 * Displays a clear placeholder until official company documents exist (FR-14).
 */
export default function PrivacyPage() {
  return (
    <LegalPlaceholderView
      {...LEGAL_PLACEHOLDERS.privacy}
      icon={ShieldCheck}
    />
  );
}
