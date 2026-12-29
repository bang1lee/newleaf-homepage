// Separate from RSVP and reminder settings. Each bookmark can be changed independently.
const prefix = 'newleaf.calendar.saved.';
export function getSavedEventIds() {
  const ids = new Set();
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(prefix) && localStorage.getItem(key) === '1') ids.add(key.slice(prefix.length));
    }
  } catch { /* Read-only calendar remains available when browser storage is blocked. */ }
  return ids;
}
export function setEventSaved(id, saved) {
  if (!/^[a-z0-9-]+$/.test(id) || typeof saved !== 'boolean') throw new TypeError('Invalid calendar bookmark');
  if (saved) localStorage.setItem(prefix + id, '1');
  else localStorage.removeItem(prefix + id);
}
