import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  Info,
} from 'lucide-react';
import TextArea from '../components/TextArea.jsx';
import LoadingIndicator from '../components/LoadingIndicator.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import {
  INQUIRY_MESSAGES,
  MEETING_PURPOSES,
} from '../constants/inquiryMessages.js';
import { validateMeetingFields } from '../utils/validation.js';
import { useAppState } from '../context/useAppState.js';

const INITIAL_MEETING = {
  purpose: '',
  preferredDate: '',
  preferredTime: '',
  message: '',
};

const TODAY_ISO = new Date().toISOString().split('T')[0];

/**
 * Mobile Meeting Request workflow (route: /meeting).
 * Collects purpose, preferred date/time, optional message, review,
 * and stores a clearly labeled demo request locally.
 */
export default function MeetingPage() {
  const { addDemoMeeting, hapticTap } = useAppState();
  const [step, setStep] = useState('form'); // 'form' | 'review' | 'result'
  const [values, setValues] = useState(INITIAL_MEETING);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'

  const handleSelectPurpose = (purpose) => {
    setValues((prev) => ({ ...prev, purpose }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.purpose;
      return next;
    });
    hapticTap();
  };



  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "preferredDate") {
      const year = value.split("-")[0];

      if (year && year.length > 4) {
        return;
      }
    }

    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleReview = (event) => {
    event.preventDefault();
    const nextErrors = validateMeetingFields(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    hapticTap();
    setStep('review');
  };

  const handleConfirmDemoRequest = () => {
    setStep('result');
    setStatus('submitting');
    setTimeout(() => {
      addDemoMeeting(values);
      setStatus('success');
    }, 750);
  };

  const handleReset = () => {
    setValues(INITIAL_MEETING);
    setErrors({});
    setStatus('idle');
    setStep('form');
  };




  return (
    <div className="px-4 py-5 space-y-5">
      <section className="space-y-1.5">
        <h1 className="font-serif text-2xl font-bold text-navy-900">
          Request a Meeting
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Share your preferred date, time, and discussion topic as a local demo request.
        </p>
      </section>

      {step === 'form' && (
        <form onSubmit={handleReview} noValidate className="space-y-4">
          {/* Meeting Purpose */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-navy-900">
              Meeting purpose <span className="text-red-700">*</span>
            </p>
            <div className="grid grid-cols-1 gap-2" role="radiogroup" aria-label="Meeting purpose">
              {MEETING_PURPOSES.map((purpose) => {
                const isSelected = values.purpose === purpose;
                return (
                  <button
                    key={purpose}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectPurpose(purpose)}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 ${isSelected
                      ? 'bg-navy-900 border-navy-900 text-white'
                      : 'bg-white border-slate-200 text-navy-900 hover:border-gold-500/60'
                      }`}
                  >
                    <span>{purpose}</span>
                    {isSelected && <Check className="h-4 w-4 text-[#E3C687]" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
            {errors.purpose && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-red-700" role="alert">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.purpose}</span>
              </p>
            )}
          </div>

          {/* Preferred Date & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label
                htmlFor="meeting-date"
                className="block text-xs font-bold text-navy-900"
              >
                Preferred date <span className="text-red-700">*</span>
              </label>
              <input
                id="meeting-date"
                name="preferredDate"
                type="date"
                min={TODAY_ISO}
                max={"9999-12-31"}
                value={values.preferredDate}
                onChange={handleChange}
                aria-invalid={errors.preferredDate ? "true" : "false"}
                className={`w-full rounded-xl border bg-white px-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus-visible:ring-2 ${errors.preferredDate
                  ? "border-2 border-red-600 focus-visible:ring-red-600"
                  : "border-slate-200 focus-visible:ring-gold-500"
                  }`}
              />
              {errors.preferredDate && (
                <p className="text-[11px] font-medium text-red-700" role="alert">
                  {errors.preferredDate}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label
                htmlFor="meeting-time"
                className="block text-xs font-bold text-navy-900"
              >
                Preferred time <span className="text-red-700">*</span>
              </label>
              <input
                id="meeting-time"
                name="preferredTime"
                type="time"
                value={values.preferredTime}
                onChange={handleChange}
                aria-invalid={errors.preferredTime ? 'true' : 'false'}
                className={`w-full rounded-xl border bg-white px-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus-visible:ring-2 ${errors.preferredTime
                  ? 'border-2 border-red-600 focus-visible:ring-red-600'
                  : 'border-slate-200 focus-visible:ring-gold-500'
                  }`}
              />
              {errors.preferredTime && (
                <p className="text-[11px] font-medium text-red-700" role="alert">
                  {errors.preferredTime}
                </p>
              )}
            </div>
          </div>

          <TextArea
            id="meeting-message"
            name="message"
            label="Optional message"
            value={values.message}
            onChange={handleChange}
            placeholder="Add any context or topics you would like to discuss..."
            rows={3}
          />

          <div className="rounded-xl bg-sky-50 border border-sky-200/80 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-slate-700">
            <Info className="h-4 w-4 shrink-0 text-navy-900 mt-0.5" aria-hidden="true" />
            <p className="leading-snug">{INQUIRY_MESSAGES.meetingDemoNotice}</p>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors cursor-pointer"
          >
            <span>Review Request</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      )}

      {step === 'review' && (
        <section aria-label="Review meeting request" className="space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs space-y-3 text-xs">
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
              <span className="text-slate-500">Purpose</span>
              <span className="font-bold text-navy-900 text-right">
                {values.purpose}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
              <span className="text-slate-500">Preferred Date</span>
              <span className="font-semibold text-navy-900">
                {values.preferredDate}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
              <span className="text-slate-500">Preferred Time</span>
              <span className="font-semibold text-navy-900">
                {values.preferredTime}
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-slate-500 block">Optional Message</span>
              <p className="text-slate-800 whitespace-pre-wrap">
                {values.message.trim() || 'None provided'}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-sky-50 border border-sky-200/80 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-slate-700">
            <Info className="h-4 w-4 shrink-0 text-navy-900 mt-0.5" aria-hidden="true" />
            <p className="leading-snug">{INQUIRY_MESSAGES.meetingDemoNotice}</p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setStep('form')}
              className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={handleConfirmDemoRequest}
              className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold-500 px-4 py-3 text-sm font-semibold text-white hover:bg-gold-600 transition-colors cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Save Demo Request</span>
            </button>
          </div>
        </section>
      )}

      {step === 'result' && (
        <section aria-live="polite" className="space-y-4">
          {status === 'submitting' && (
            <LoadingIndicator label="Saving demo meeting request locally..." />
          )}

          {status === 'success' && (
            <div className="space-y-4">
              <FeedbackMessage
                variant="success"
                title={INQUIRY_MESSAGES.meetingSuccessTitle}
                message={INQUIRY_MESSAGES.meetingSuccessBody}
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
                  onClick={handleReset}
                  className="min-h-[44px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  New Request
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
