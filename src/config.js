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
export const SHARE_TEXT =
  'I just took 20 minutes back from my phone with the Lumi challenge. Can you?';

export const CHALLENGE_MINUTES = 20;

/** Add ?demo (or #demo) to the URL to run a 20-second challenge (for judges / testing). */
export const DEMO_SECONDS = 20;

export function isDemoMode() {
  try {
    return new URLSearchParams(window.location.search).has('demo') || window.location.hash === '#demo';
  } catch {
    return false;
  }
}

export function getChallengeDurationMs() {
  return isDemoMode() ? DEMO_SECONDS * 1000 : CHALLENGE_MINUTES * 60 * 1000;
}

export function getShareUrl() {
  if (SHARE_URL) return SHARE_URL;
  const { origin, pathname } = window.location;
  return origin && origin !== 'null' ? origin + pathname : window.location.href.split('?')[0];
}
