export function formatHoursMinutes(totalMinutes) {
  const mins = Math.round(totalMinutes);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/** 1199000 -> "19:59" (rounds up so the clock shows 20:00 at the start). */
export function formatClock(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Human duration for the completion screen. */
export function formatReclaimed(ms) {
  const secs = Math.max(0, Math.round(ms / 1000));
  if (secs < 60) return `${secs} second${secs === 1 ? '' : 's'}`;
  const mins = Math.floor(secs / 60);
  return `${mins} minute${mins === 1 ? '' : 's'}`;
}

export function formatNumber(n) {
  return Math.round(n).toLocaleString('en-GB');
}
