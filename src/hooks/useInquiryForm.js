import { useEffect, useRef, useState } from 'react';
import {
  validateInquiryDetails,
  validateInquiryField,
} from '../utils/validation.js';
import { useAppState } from '../context/useAppState.js';

const INITIAL_VALUES = {
  category: '',
  fullName: '',
  email: '',
  phone: '',
  message: '',
};

const SIMULATION_DELAY_MS = 850;

/**
 * Multi-step Inquiry workflow hook (Section 5).
 * Preserves state across steps, supports local draft persistence,
 * and handles local demo submission lifecycle.
 */
export function useInquiryForm() {
  const {
    inquiryDraft,
    saveInquiryDraft,
    clearInquiryDraft,
    addDemoInquiry,
    hapticTap,
  } = useAppState();

  const [step, setStep] = useState(() =>
    inquiryDraft?.category ? 2 : 1
  );
  const [values, setValues] = useState(() =>
    inquiryDraft
      ? {
          category: inquiryDraft.category ?? '',
          fullName: inquiryDraft.fullName ?? '',
          email: inquiryDraft.email ?? '',
          phone: inquiryDraft.phone ?? '',
          message: inquiryDraft.message ?? '',
        }
      : INITIAL_VALUES
  );
  const [errors, setErrors] = useState({});
  const [submissionStatus, setSubmissionStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [draftSavedBanner, setDraftSavedBanner] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const selectCategory = (category) => {
    setValues((prev) => ({ ...prev, category }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.category;
      return next;
    });
    setDraftSavedBanner(false);
    hapticTap();
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setDraftSavedBanner(false);

    if (errors[name]) {
      const fieldError = validateInquiryField(name, value);
      setErrors((prev) => {
        const next = { ...prev };
        if (fieldError) {
          next[name] = fieldError;
        } else {
          delete next[name];
        }
        return next;
      });
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!['fullName', 'email', 'message'].includes(name)) return;
    const fieldError = validateInquiryField(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (fieldError) {
        next[name] = fieldError;
      } else {
        delete next[name];
      }
      return next;
    });
  };

  const goNext = () => {
    if (step === 1) {
      if (!values.category) {
        setErrors({ category: 'Please select an inquiry category.' });
        return { ok: false, errors: { category: 'Please select an inquiry category.' } };
      }
      setErrors({});
      setStep(2);
      hapticTap();
      return { ok: true, errors: {} };
    }

    if (step === 2) {
      const nextErrors = validateInquiryDetails(values);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) {
        return { ok: false, errors: nextErrors };
      }
      setStep(3);
      hapticTap();
      return { ok: true, errors: {} };
    }

    return { ok: true, errors: {} };
  };

  const goBack = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
    hapticTap();
  };

  const saveDraft = () => {
    saveInquiryDraft(values);
    setDraftSavedBanner(true);
  };

  const submitDemo = (outcome = 'success') => {
    if (submissionStatus === 'submitting') return;

    const detailErrors = validateInquiryDetails(values);
    if (!values.category || Object.keys(detailErrors).length > 0) {
      setErrors(detailErrors);
      setStep(!values.category ? 1 : 2);
      return;
    }

    setStep(4);
    setSubmissionStatus('submitting');

    timerRef.current = setTimeout(() => {
      if (outcome === 'error') {
        setSubmissionStatus('error');
      } else {
        addDemoInquiry(values);
        clearInquiryDraft();
        setSubmissionStatus('success');
      }
      timerRef.current = null;
    }, SIMULATION_DELAY_MS);
  };

  const startNewInquiry = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmissionStatus('idle');
    setDraftSavedBanner(false);
    setStep(1);
  };

  return {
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
  };
}
