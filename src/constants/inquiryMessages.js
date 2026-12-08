/**
 * Centralized feedback copy and step labels for Inquiry & Meeting workflows.
 * Strictly avoids any claim that a message or request was sent, delivered, or scheduled.
 */
export const INQUIRY_CATEGORIES = [
  'General inquiry',
  'Investment-related inquiry',
  'Business partnership',
  'Other',
];

export const MEETING_PURPOSES = [
  'General introduction',
  'Investment-related discussion',
  'Business partnership',
  'Other',
];

export const INQUIRY_MESSAGES = {
  demoNotice:
    'Frontend demonstration only. Your inquiry will not be sent to American Private Equity Group.',
  submittingLabel: 'Running local demo submission...',
  simulatedSuccessTitle: 'Demo Submission Completed Locally',
  simulatedSuccessBody:
    'Demo submission completed locally. No inquiry was sent to American Private Equity Group.',
  simulatedFailureTitle: 'Simulated Submission Failed (Demo)',
  simulatedFailureBody:
    'This is a simulated failure state for local demonstration. No inquiry was sent to the company. You may retry below.',
  meetingDemoNotice:
    'Demo request only. This prototype does not check real calendar availability or schedule confirmed appointments.',
  meetingSuccessTitle: 'Demo Meeting Request Saved Locally',
  meetingSuccessBody:
    'Your demo meeting request has been recorded locally in My Activity. No appointment was scheduled with APEG.',
};
