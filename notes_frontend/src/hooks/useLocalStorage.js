import { useEffect, useState } from 'react';

/**
 * Safely JSON-parses a localStorage value.
 * Returns fallbackValue if parsing fails or if value is null/undefined.
 */
function safeParseJson(rawValue, fallbackValue) {
  if (rawValue === null || rawValue === undefined) return fallbackValue;
  try {
    return JSON.parse(rawValue);
  } catch {
    return fallbackValue;
  }
}

/**
 * PUBLIC_INTERFACE
 * React hook that persists state to localStorage.
 *
 * - Reads initial value from localStorage (with safe JSON parsing).
 * - Persists changes back to localStorage on updates.
 *
 * @param {string} key Storage key (e.g., 'notes_v1')
 * @param {any} initialValue Fallback value used when key is missing or invalid
 * @returns {[any, Function]} [value, setValue]
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const existing = safeParseJson(window.localStorage.getItem(key), initialValue);
    return existing ?? initialValue;
  });

  useEffect(() => {
    // Avoid writing undefined; keep storage consistent.
    if (value === undefined) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
