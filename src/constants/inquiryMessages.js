/**
 * Centralized feedback copy for the Inquiry form (FR-09, FR-10).
 * Strictly avoids any claim that a message was sent, delivered, or received.
 */
export const INQUIRY_MESSAGES = {
  demoNotice:
    'This is a frontend demonstration only. Your inquiry will not be sent to the company.',
  submittingLabel: 'Running local demo submission...',
  simulatedSuccessTitle: 'Demo Submission Completed Locally',
  simulatedSuccessBody:
    'Demo submission completed locally. No inquiry was sent to the company.',
  simulatedFailureTitle: 'Simulated Submission Failed (Demo)',
  simulatedFailureBody:
    'This is a simulated failure state for local demonstration. No inquiry was sent to the company. You may retry below.',
};
