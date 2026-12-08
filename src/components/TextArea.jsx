import { AlertCircle } from 'lucide-react';

/**
 * Reusable controlled multiline textarea field with persistent label,
 * optional hint, and accessible non-color-only error feedback (FR-08).
 */
export default function TextArea({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  placeholder = '',
  hint = '',
  error = '',
  required = false,
  disabled = false,
  rows = 4,
  inputRef,
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className="block text-xs font-bold text-navy-900"
      >
        {label}
        {required && (
          <span className="ml-0.5 text-red-700" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <textarea
        ref={inputRef}
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={describedBy}
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition-colors resize-y focus:outline-none focus-visible:ring-2 ${
          error
            ? 'border-2 border-red-600 focus-visible:ring-red-600'
            : 'border-slate-200 focus-visible:ring-gold-500'
        } disabled:bg-slate-100 disabled:text-slate-500`}
      />

      {hint && !error && (
        <p id={hintId} className="text-[11px] text-slate-500">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          className="flex items-center gap-1.5 text-xs font-medium text-red-700"
          role="alert"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
