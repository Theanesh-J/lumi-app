// Campaign settings. Override via .env (see .env.example) — no code changes needed.

/**
 * Official Lumi Kickstarter / waitlist URL.
 * PLACEHOLDER until the Kickstarter page exists: set VITE_WAITLIST_URL in .env (or edit this line).
 * While it's a placeholder, the button shows a friendly "coming soon" note instead of navigating.
 */
export const WAITLIST_PLACEHOLDER = 'https://www.kickstarter.com/PLACEHOLDER-lumi';
export const WAITLIST_URL = import.meta.env.VITE_WAITLIST_URL || WAITLIST_PLACEHOLDER;
export const isWaitlistPlaceholder = () => WAITLIST_URL === WAITLIST_PLACEHOLDER;

/** URL shared with friends. Blank = the page the user is currently on. */
export const SHARE_URL = import.meta.env.VITE_SHARE_URL || '';

export const SHARE_TITLE = 'Lumi · Take 20 minutes back';
export const shareText = (minutes = DEFAULT_MINUTES) =>
  `I just took ${minutes} minutes back from my phone with the Lumi challenge. Can you?`;

/** Challenge lengths the user can pick (minutes). 20 is the campaign default. */
export const DURATION_OPTIONS = [5, 10, 15, 20, 30, 45, 60];
export const DEFAULT_MINUTES = 20;
export const CHALLENGE_MINUTES = DEFAULT_MINUTES; // kept for older imports

/** Add ?demo (or #demo) to the URL to speed challenges up: 1 minute runs as 1 second (judges / testing). */

export function isDemoMode() {
  try {
    return new URLSearchParams(window.location.search).has('demo') || window.location.hash === '#demo';
  } catch {
    return false;
  }
}

export function getChallengeDurationMs(minutes = DEFAULT_MINUTES) {
  return isDemoMode() ? minutes * 1000 : minutes * 60 * 1000;
}

export function getShareUrl() {
  if (SHARE_URL) return SHARE_URL;
  const { origin, pathname } = window.location;
  return origin && origin !== 'null' ? origin + pathname : window.location.href.split('?')[0];
}
