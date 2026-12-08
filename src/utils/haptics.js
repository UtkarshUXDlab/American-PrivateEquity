/**
 * Triggers subtle haptic feedback only if supported by the browser/device
 * and enabled in user preferences.
 */
export function triggerHaptic(enabled = true, durationMs = 12) {
  if (!enabled) return;
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(durationMs);
    }
  } catch {
    // Ignore unsupported platform errors.
  }
}
