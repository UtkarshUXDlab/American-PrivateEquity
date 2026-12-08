const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Checks whether a trimmed email string matches a practical client-side format (FR-07).
 */
export function isValidEmailFormat(email) {
  const trimmed = (email ?? '').trim();
  return EMAIL_FORMAT_REGEX.test(trimmed);
}

/**
 * Validates a single inquiry field by name (FR-06, FR-07).
 * Returns an error string, or empty string if valid.
 */
export function validateInquiryField(fieldName, value) {
  const trimmed = (value ?? '').trim();

  if (fieldName === 'name') {
    return trimmed.length === 0 ? 'Name is required.' : '';
  }

  if (fieldName === 'email') {
    if (trimmed.length === 0) {
      return 'Email is required.';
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
 * Validates all inquiry fields after trimming whitespace (FR-06, FR-07).
 * Returns an object keyed by field name with concise error messages.
 */
export function validateInquiryForm(values) {
  const errors = {};

  for (const fieldName of ['name', 'email', 'message']) {
    const error = validateInquiryField(fieldName, values[fieldName]);
    if (error) {
      errors[fieldName] = error;
    }
  }

  return errors;
}
