const PREFIX = 'bikashkaam_demo_';

export const safeStorage = {
  get(key, fallback) {
    try {
      const raw = window.localStorage.getItem(`${PREFIX}${key}`);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  },
  remove(key) {
    try {
      window.localStorage.removeItem(`${PREFIX}${key}`);
    } catch {
      // Ignore storage errors
    }
  },
};
