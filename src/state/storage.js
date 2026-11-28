// Session-only persistence: survives a refresh, cleared when the tab closes.
// Wrapped in try/catch because some in-app browsers block storage.
export function loadSession(key, fallback) {
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveSession(key, value) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}
