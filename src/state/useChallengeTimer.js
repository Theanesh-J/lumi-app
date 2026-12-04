import { useCallback, useEffect, useRef, useState } from 'react';
import { loadSession, saveSession } from './storage.js';

const KEY = 'lumi.timer';

/*
 * status: 'idle' | 'running' | 'paused' | 'done' (reached zero) | 'ended' (stopped early)
 *
 * While running we store `endAt` (a timestamp), not a ticking counter. Remaining time is
 * always endAt - Date.now(), so the clock stays accurate even if the phone locks, the tab
 * is backgrounded or the page is refreshed.
 */
const INITIAL = {
  status: 'idle',
  activityId: null,
  durationMs: 0,
  endAt: null,
  remainingMs: 0, // only meaningful while paused / finished
  completedMs: 0, // time actually spent, set when finished
  minutes: 0, // chosen challenge length
  startedAt: null, // identifies this run (used to credit leaderboard minutes once)
};

export function useChallengeTimer({ onComplete }) {
  const [timer, setTimer] = useState(() => loadSession(KEY, INITIAL));
  const [now, setNow] = useState(() => Date.now());
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => saveSession(KEY, timer), [timer]);

  // Tick only while running. Also re-check immediately when the user returns to the tab.
  useEffect(() => {
    if (timer.status !== 'running') return undefined;
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [timer.status]);

  // Reached zero -> finish and notify (App navigates to the completion screen).
  useEffect(() => {
    if (timer.status === 'running' && now >= timer.endAt) {
      setTimer((t) => ({ ...t, status: 'done', endAt: null, remainingMs: 0, completedMs: t.durationMs }));
      onCompleteRef.current?.();
    }
  }, [now, timer.status, timer.endAt]);

  const start = useCallback((activityId, durationMs, minutes) => {
    const t = Date.now();
    setNow(t);
    setTimer({ ...INITIAL, status: 'running', activityId, durationMs, endAt: t + durationMs, remainingMs: durationMs, minutes, startedAt: t });
  }, []);

  const pause = useCallback(() => {
    setTimer((t) =>
      t.status === 'running'
        ? { ...t, status: 'paused', remainingMs: Math.max(0, t.endAt - Date.now()), endAt: null }
        : t
    );
  }, []);

  const resume = useCallback(() => {
    const n = Date.now();
    setNow(n);
    setTimer((t) => (t.status === 'paused' ? { ...t, status: 'running', endAt: n + t.remainingMs } : t));
  }, []);

  const endEarly = useCallback(() => {
    setTimer((t) => {
      if (t.status !== 'running' && t.status !== 'paused') return t;
      const remaining = t.status === 'running' ? Math.max(0, t.endAt - Date.now()) : t.remainingMs;
      return { ...t, status: 'ended', endAt: null, remainingMs: remaining, completedMs: t.durationMs - remaining };
    });
  }, []);

  const reset = useCallback(() => setTimer(INITIAL), []);

  const remainingMs =
    timer.status === 'running' ? Math.max(0, timer.endAt - now) : timer.remainingMs;

  return {
    ...timer,
    remainingMs,
    elapsedMs: timer.durationMs - remainingMs,
    progress: timer.durationMs ? 1 - remainingMs / timer.durationMs : 0,
    isActive: timer.status === 'running' || timer.status === 'paused',
    isFinished: timer.status === 'done' || timer.status === 'ended',
    start,
    pause,
    resume,
    endEarly,
    reset,
  };
}
