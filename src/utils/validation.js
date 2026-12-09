const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_YYYY_MM_DD_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Checks whether a trimmed email string matches a practical client-side format.
 */
export function isValidEmailFormat(email) {
  const trimmed = (email ?? '').trim();
  return EMAIL_FORMAT_REGEX.test(trimmed);
}

/**
 * Validates a single inquiry detail field by name.
 */
export function validateInquiryField(fieldName, value) {
  const trimmed = (value ?? '').trim();

  if (fieldName === 'fullName') {
    return trimmed.length === 0 ? 'Full name is required.' : '';
  }

  if (fieldName === 'email') {
    if (trimmed.length === 0) {
      return 'Email address is required.';
    }
    if (!isValidEmailFormat(trimmed)) {
      return 'Please enter a valid email address.';
    }
    return '';
  }

  if (fieldName === 'message') {
    return trimmed.length === 0 ? 'Message is required.' : '';
  }

  return '';
}

/**
 * Validates Step 2 details of the multi-step inquiry form.
 */
export function validateInquiryDetails(values) {
  const errors = {};
  for (const fieldName of ['fullName', 'email', 'message']) {
    const error = validateInquiryField(fieldName, values[fieldName]);
    if (error) {
      errors[fieldName] = error;
    }
  }
  return errors;
}

/**
 * Validates meeting request form fields.
 */
export function validateMeetingFields(values, minDate, maxDate = '9999-12-31') {
  const errors = {};

  if (!values.purpose || values.purpose.trim().length === 0) {
    errors.purpose = 'Please select a meeting purpose.';
  }

  const rawDate = (values.preferredDate ?? '').trim();
  if (rawDate.length === 0) {
    errors.preferredDate = 'Preferred date is required.';
  } else if (!DATE_YYYY_MM_DD_REGEX.test(rawDate)) {
    errors.preferredDate = 'Please enter a valid date with a 4-digit year.';
  } else if (minDate && rawDate < minDate) {
    errors.preferredDate = 'Preferred date cannot be in the past.';
  } else if (maxDate && rawDate > maxDate) {
    errors.preferredDate = 'Please choose a nearer preferred date.';
  }

  if (!values.preferredTime || values.preferredTime.trim().length === 0) {
    errors.preferredTime = 'Preferred time is required.';
  }

  return errors;
}
