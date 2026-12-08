import { FileText } from 'lucide-react';
import LegalPlaceholderView from '../components/LegalPlaceholderView.jsx';
import { LEGAL_PLACEHOLDERS } from '../content/legalPlaceholders.js';

/**
 * Terms & Conditions screen (route: /terms).
 * Displays a clear placeholder until official company documents exist (FR-14).
 */
export default function TermsPage() {
  return (
    <LegalPlaceholderView
      {...LEGAL_PLACEHOLDERS.terms}
      icon={FileText}
    />
  );
}
