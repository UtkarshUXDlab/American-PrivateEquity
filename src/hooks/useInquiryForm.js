import { useEffect, useRef, useState } from 'react';
import { validateInquiryField, validateInquiryForm } from '../utils/validation.js';

const INITIAL_VALUES = {
  name: '',
  email: '',
  message: '',
};

const SIMULATION_DELAY_MS = 850;

/**
 * Local React state hook for the Inquiry form (FR-05 through FR-09).
 * Manages controlled values, field errors, and local simulated submission lifecycle.
 */
export function useInquiryForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submissionStatus, setSubmissionStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (submissionStatus === 'success' || submissionStatus === 'error') {
      setSubmissionStatus('idle');
    }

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

  const validateOnSubmit = () => {
    const nextErrors = validateInquiryForm(values);
    setErrors(nextErrors);
    return nextErrors;
  };

  const startSimulatedSubmission = (outcome = 'success') => {
    if (submissionStatus === 'submitting') {
      return;
    }

    setSubmissionStatus('submitting');

    timerRef.current = setTimeout(() => {
      if (outcome === 'error') {
        // Preserve entered fields on simulated failure so user can retry.
        setSubmissionStatus('error');
      } else {
        // Reset fields on simulated success.
        setValues(INITIAL_VALUES);
        setErrors({});
        setSubmissionStatus('success');
      }
      timerRef.current = null;
    }, SIMULATION_DELAY_MS);
  };

  const resetStatus = () => {
    setSubmissionStatus('idle');
  };

  return {
    values,
    errors,
    submissionStatus,
    handleChange,
    handleBlur,
    validateOnSubmit,
    startSimulatedSubmission,
    resetStatus,
  };
}
