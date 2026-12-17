import { useState, useEffect } from 'react';
export function useLocalStorage(key, fallback, normalize = value => value) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : normalize(JSON.parse(raw));
    } catch { return fallback; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch { console.warn('Pandora could not save local data.'); }
  }, [key, value]);
  return [value, setValue];
}
