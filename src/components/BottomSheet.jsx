import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/**
 * Accessible mobile bottom sheet scoped inside the app frame.
 * Closes on backdrop click, close button, or Escape key.
 */
export default function BottomSheet({ isOpen, onClose, title, children }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="absolute inset-0 z-50 flex items-end justify-center"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-navy-950/50 backdrop-blur-[1px] transition-opacity"
      />
      <div className="relative z-10 w-full rounded-t-3xl bg-white shadow-2xl border-t border-slate-200 px-5 pt-3 pb-7 space-y-4">
        <div
          aria-hidden="true"
          className="mx-auto h-1 w-10 rounded-full bg-slate-300"
        />
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold text-navy-900">{title}</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}
