import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Check,
  Info,
  Save,
  Send,
} from 'lucide-react';
import TextField from '../components/TextField.jsx';
import TextArea from '../components/TextArea.jsx';
import LoadingIndicator from '../components/LoadingIndicator.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import { useInquiryForm } from '../hooks/useInquiryForm.js';
import {
  INQUIRY_CATEGORIES,
  INQUIRY_MESSAGES,
} from '../constants/inquiryMessages.js';

const STEP_LABELS = ['Category', 'Details', 'Review', 'Result'];

/**
 * Guided 4-step Inquiry workflow (route: /inquiry).
 * Supports category selection, validated details, review, draft saving,
 * and clearly labeled local demo submission results.
 */
export default function InquiryPage() {
  const {
    step,
    values,
    errors,
    submissionStatus,
    draftSavedBanner,
    selectCategory,
    handleChange,
    handleBlur,
    goNext,
    goBack,
    saveDraft,
    submitDemo,
    startNewInquiry,
  } = useInquiryForm();

  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const isSubmitting = submissionStatus === 'submitting';

  const handleNextStep = () => {
    const result = goNext();
    if (!result.ok && step === 2) {
      const refs = {
        fullName: fullNameRef,
        email: emailRef,
        message: messageRef,
      };
      const firstInvalid = ['fullName', 'email', 'message'].find(
        (key) => result.errors[key]
      );
      if (firstInvalid) {
        refs[firstInvalid]?.current?.focus();
      }
    }
  };

  return (
    <div className="px-4 py-5 space-y-5">
      {/* Header & Step Progress */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="font-serif text-2xl font-bold text-navy-900">
              Start an Inquiry
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Step {step} of 4 &middot; {STEP_LABELS[step - 1]}
            </p>
          </div>
          {step < 4 && (
            <button
              type="button"
              onClick={saveDraft}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-navy-900 shadow-2xs hover:border-gold-500/60 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
            >
              <Save className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
              <span>Save Draft</span>
            </button>
          )}
        </div>

        {/* Step Indicator Bar */}
        <div
          aria-label="Inquiry progress"
          className="grid grid-cols-4 gap-1.5"
        >
          {STEP_LABELS.map((label, index) => {
            const stepNumber = index + 1;
            const isCompleted = step > stepNumber;
            const isCurrent = step === stepNumber;
            return (
              <div key={label} className="space-y-1">
                <div
                  className={`h-1.5 rounded-full transition-colors ${
                    isCompleted || isCurrent ? 'bg-navy-900' : 'bg-slate-200'
                  }`}
                />
                <p
                  className={`text-[10px] font-semibold text-center ${
                    isCurrent ? 'text-navy-900' : 'text-slate-400'
                  }`}
                >
                  {label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {draftSavedBanner && step < 4 && (
        <div
          role="status"
          className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-emerald-900"
        >
          <span className="flex items-center gap-2 font-medium">
            <BookmarkCheck className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>Draft saved locally. You can resume anytime from My Activity.</span>
          </span>
        </div>
      )}

      {/* STEP 1: Category Selection */}
      {step === 1 && (
        <section aria-label="Select inquiry category" className="space-y-3">
          <p className="text-xs sm:text-sm text-slate-700">
            Select the category that best describes your inquiry.
          </p>

          <div className="space-y-2.5" role="radiogroup" aria-label="Inquiry category">
            {INQUIRY_CATEGORIES.map((category) => {
              const isSelected = values.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => selectCategory(category)}
                  className={`w-full flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 ${
                    isSelected
                      ? 'bg-navy-900 border-navy-900 text-white shadow-xs'
                      : 'bg-white border-slate-200 text-navy-900 hover:border-gold-500/60'
                  }`}
                >
                  <span className="text-sm font-semibold">{category}</span>
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'bg-[#E3C687] border-[#E3C687] text-navy-950'
                        : 'border-slate-300'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>

          {errors.category && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-red-700" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.category}</span>
            </p>
          )}

          <div className="pt-2">
            <button
              type="button"
              onClick={handleNextStep}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#E3C687] px-4 py-3 text-sm font-semibold text-navy-950 shadow-xs hover:bg-gold-500 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
            >
              <span>Continue to Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STEP 2: Enter Details */}
      {step === 2 && (
        <section aria-label="Enter contact details" className="space-y-4">
          <div className="rounded-xl bg-white border border-slate-200/80 px-3.5 py-2.5 flex items-center justify-between text-xs">
            <span className="text-slate-500">Category</span>
            <span className="font-bold text-navy-900">{values.category}</span>
          </div>

          <div className="space-y-3.5">
            <TextField
              id="inquiry-fullName"
              name="fullName"
              label="Full name"
              type="text"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.fullName}
              placeholder="Enter your full name"
              autoComplete="name"
              inputRef={fullNameRef}
              required
            />

            <TextField
              id="inquiry-email"
              name="email"
              label="Email address"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              placeholder="Enter your email address"
              autoComplete="email"
              inputRef={emailRef}
              required
            />

            <TextField
              id="inquiry-phone"
              name="phone"
              label="Phone number"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              placeholder="Optional phone number"
              autoComplete="tel"
            />

            <TextArea
              id="inquiry-message"
              name="message"
              label="Message"
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.message}
              placeholder="How can we help you?"
              rows={4}
              inputRef={messageRef}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={goBack}
              className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={handleNextStep}
              className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <span>Review</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STEP 3: Review Information */}
      {step === 3 && (
        <section aria-label="Review inquiry" className="space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs space-y-3 text-xs">
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
              <span className="text-slate-500">Category</span>
              <span className="font-bold text-navy-900 text-right">
                {values.category}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
              <span className="text-slate-500">Full Name</span>
              <span className="font-semibold text-navy-900 text-right">
                {values.fullName.trim()}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
              <span className="text-slate-500">Email</span>
              <span className="font-semibold text-navy-900 text-right break-all">
                {values.email.trim()}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
              <span className="text-slate-500">Phone</span>
              <span className="font-semibold text-navy-900 text-right">
                {values.phone.trim() || 'Not provided'}
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-slate-500 block">Message</span>
              <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">
                {values.message.trim()}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-sky-50 border border-sky-200/80 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-slate-700">
            <Info className="h-4 w-4 shrink-0 text-navy-900 mt-0.5" aria-hidden="true" />
            <p className="leading-snug">{INQUIRY_MESSAGES.demoNotice}</p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={goBack}
              className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={() => submitDemo('success')}
              className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold-500 px-4 py-3 text-sm font-semibold text-white hover:bg-gold-600 transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Demo</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => submitDemo('error')}
            className="w-full text-center text-xs font-semibold text-slate-600 underline hover:text-navy-900 py-1 cursor-pointer"
          >
            Test simulated failure state (demo)
          </button>
        </section>
      )}

      {/* STEP 4: Submission Result */}
      {step === 4 && (
        <section aria-label="Submission result" aria-live="polite" className="space-y-4">
          {isSubmitting && (
            <LoadingIndicator label={INQUIRY_MESSAGES.submittingLabel} />
          )}

          {submissionStatus === 'success' && (
            <div className="space-y-4">
              <FeedbackMessage
                variant="success"
                title={INQUIRY_MESSAGES.simulatedSuccessTitle}
                message={INQUIRY_MESSAGES.simulatedSuccessBody}
              />

              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/activity"
                  className="min-h-[44px] inline-flex items-center justify-center rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800 transition-colors"
                >
                  View My Activity
                </Link>
                <button
                  type="button"
                  onClick={startNewInquiry}
                  className="min-h-[44px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Start Another
                </button>
              </div>
            </div>
          )}

          {submissionStatus === 'error' && (
            <div className="space-y-3">
              <FeedbackMessage
                variant="error"
                title={INQUIRY_MESSAGES.simulatedFailureTitle}
                message={INQUIRY_MESSAGES.simulatedFailureBody}
                onRetry={() => submitDemo('success')}
              />
              <button
                type="button"
                onClick={goBack}
                className="w-full min-h-[44px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Back to Review
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
