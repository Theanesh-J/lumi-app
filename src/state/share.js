import { SHARE_TITLE, getShareUrl, shareText } from '../config.js';

export const canNativeShare = () =>
  typeof navigator !== 'undefined' && typeof navigator.share === 'function';

/** Opens the phone's native share sheet. Returns 'shared' | 'cancelled' | 'unsupported'. */
export async function nativeShare(minutes) {
  if (!canNativeShare()) return 'unsupported';
  try {
    await navigator.share({ title: SHARE_TITLE, text: shareText(minutes), url: getShareUrl() });
    return 'shared';
  } catch (err) {
    return err && err.name === 'AbortError' ? 'cancelled' : 'unsupported';
  }
}

/** Copies the share link. Returns true on success. */
export async function copyShareLink() {
  const value = getShareUrl();
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    // Fallback for older / restricted browsers
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}
