import { useCallback, useEffect, useState } from 'react';

/**
 * Synchronises React state with localStorage.
 * Falls back to initialValue when the key is absent or the stored value cannot be parsed.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value) => {
      try {
        const valueToStore =
          typeof value === 'function' ? value(storedValue) : value;
        setStoredValue(valueToStore);
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch {
        // Storage unavailable — keep in-memory state only.
      }
    },
    [key, storedValue]
  );

  // Sync across tabs.
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === key) {
        try {
          const updated =
            event.newValue !== null
              ? JSON.parse(event.newValue)
              : initialValue;
          setStoredValue(updated);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, initialValue]);

  return [storedValue, setValue];
}
