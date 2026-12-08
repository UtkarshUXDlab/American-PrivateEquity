import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, Send } from 'lucide-react';
import TextField from '../components/TextField.jsx';
import TextArea from '../components/TextArea.jsx';
import LoadingIndicator from '../components/LoadingIndicator.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import { useInquiryForm } from '../hooks/useInquiryForm.js';
import { INQUIRY_MESSAGES } from '../constants/inquiryMessages.js';

/**
 * Inquiry screen (route: /inquiry).
 * Handles validation, loading state, and local simulated success/failure outcomes (FR-05 to FR-10).
 */
export default function InquiryPage() {
  const {
    values,
    errors,
    submissionStatus,
    handleChange,
    handleBlur,
    validateOnSubmit,
    startSimulatedSubmission,
    resetStatus,
  } = useInquiryForm();

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const isSubmitting = submissionStatus === 'submitting';

  const focusFirstInvalidField = (validationErrors) => {
    const fieldRefs = {
      name: nameRef,
      email: emailRef,
      message: messageRef,
    };
    const firstInvalidField = ['name', 'email', 'message'].find(
      (field) => validationErrors[field]
    );
    if (firstInvalidField) {
      fieldRefs[firstInvalidField]?.current?.focus();
    }
  };

  const runValidatedSubmission = (outcome) => {
    if (isSubmitting) return;
    const validationErrors = validateOnSubmit();
    if (Object.keys(validationErrors).length > 0) {
      focusFirstInvalidField(validationErrors);
      return;
    }
    startSimulatedSubmission(outcome);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runValidatedSubmission('success');
  };

  return (
    <div className="px-4 py-5 space-y-4">
      <section className="space-y-1.5">
        <h1 className="font-serif text-2xl font-bold text-navy-900">
          Send an Inquiry
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Have a question or want to learn more? Send us a note using the form below.
        </p>
      </section>

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <TextField
          id="inquiry-name"
          name="name"
          label="Name"
          type="text"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.name}
          placeholder="Enter your name"
          autoComplete="name"
          inputRef={nameRef}
          disabled={isSubmitting}
          required
        />

        <TextField
          id="inquiry-email"
          name="email"
          label="Email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          placeholder="Enter your email"
          autoComplete="email"
          inputRef={emailRef}
          disabled={isSubmitting}
          required
        />

        <TextArea
          id="inquiry-message"
          name="message"
          label="Message"
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.message}
          placeholder="Type your message here..."
          rows={4}
          inputRef={messageRef}
          disabled={isSubmitting}
          required
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-3 text-sm font-semibold text-white shadow-xs hover:bg-gold-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{isSubmitting ? 'Submitting...' : 'Submit Inquiry'}</span>
        </button>

        {/* Live feedback region for loading and simulated outcomes */}
        <div aria-live="polite" className="space-y-2.5">
          {isSubmitting && (
            <LoadingIndicator label={INQUIRY_MESSAGES.submittingLabel} />
          )}

          {submissionStatus === 'success' && (
            <FeedbackMessage
              variant="success"
              title={INQUIRY_MESSAGES.simulatedSuccessTitle}
              message={INQUIRY_MESSAGES.simulatedSuccessBody}
              onDismiss={resetStatus}
            />
          )}

          {submissionStatus === 'error' && (
            <FeedbackMessage
              variant="error"
              title={INQUIRY_MESSAGES.simulatedFailureTitle}
              message={INQUIRY_MESSAGES.simulatedFailureBody}
              onRetry={() => runValidatedSubmission('success')}
            />
          )}

          <div className="rounded-xl bg-sky-50 border border-sky-200/80 px-3.5 py-2.5 space-y-2 text-xs text-slate-700">
            <div className="flex items-start gap-2.5">
              <Info className="h-4 w-4 shrink-0 text-navy-900 mt-0.5" aria-hidden="true" />
              <p className="leading-snug">{INQUIRY_MESSAGES.demoNotice}</p>
            </div>
            <div className="pl-6">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => runValidatedSubmission('error')}
                className="text-[11px] font-semibold text-navy-900 underline hover:text-gold-600 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded"
              >
                Simulate failure outcome (demo)
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="pt-1">
        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View office contact details</span>
        </Link>
      </div>
    </div>
  );
}
