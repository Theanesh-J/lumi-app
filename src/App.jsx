import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_MINUTES, DURATION_OPTIONS, getChallengeDurationMs, isDemoMode } from './config.js';
import ActiveChallenge from './screens/ActiveChallenge.jsx';
import ChooseChallenge from './screens/ChooseChallenge.jsx';
import Complete from './screens/Complete.jsx';
import Habits from './screens/Habits.jsx';
import Leaderboards from './screens/Leaderboards.jsx';
import { EMPTY_PROFILE } from './components/ProfileCard.jsx';
import MeetLumi from './screens/MeetLumi.jsx';
import Welcome from './screens/Welcome.jsx';
import { loadSession, saveSession } from './state/storage.js';
import { useChallengeTimer } from './state/useChallengeTimer.js';

const SCREENS = ['welcome', 'habits', 'choose', 'active', 'lumi', 'complete', 'leaderboard'];

// --- Browser-history helpers: lets the phone's back gesture move between screens. ---
function historyDepth() {
  try {
    return window.history.state?.lumiDepth ?? 0;
  } catch {
    return 0;
  }
}
function writeHistory(method, screen, depth) {
  try {
    window.history[method]({ lumiScreen: screen, lumiDepth: depth }, '');
  } catch {
    /* sandboxed iframes may block history — navigation still works in-app */
  }
}

export default function App() {
  const [screen, setScreen] = useState(() => {
    const s = loadSession('lumi.screen', 'welcome');
    return SCREENS.includes(s) ? s : 'welcome';
  });
  const [dailyMinutes, setDailyMinutes] = useState(() => loadSession('lumi.daily', 192)); // 3h 12m
  const [activityId, setActivityId] = useState(() => loadSession('lumi.activity', null));

  const [challengeMinutes, setChallengeMinutes] = useState(() => {
    const m = loadSession('lumi.minutes', DEFAULT_MINUTES);
    return DURATION_OPTIONS.includes(m) ? m : DEFAULT_MINUTES;
  });
  useEffect(() => saveSession('lumi.minutes', challengeMinutes), [challengeMinutes]);
  const [lbTab, setLbTab] = useState(() => loadSession('lumi.lbTab', 'universities'));
  // Leaderboard credit for challenges finished this session: { minutes, counted: [startedAt…] }
  const [reclaimed, setReclaimed] = useState(() => loadSession('lumi.reclaimed', { minutes: 0, counted: [] }));

  useEffect(() => saveSession('lumi.screen', screen), [screen]);
  useEffect(() => saveSession('lumi.lbTab', lbTab), [lbTab]);
  const [profile, setProfile] = useState(() => ({ ...EMPTY_PROFILE, ...loadSession('lumi.profile', EMPTY_PROFILE) }));
  useEffect(() => saveSession('lumi.profile', profile), [profile]);
  useEffect(() => saveSession('lumi.reclaimed', reclaimed), [reclaimed]);
  useEffect(() => saveSession('lumi.daily', dailyMinutes), [dailyMinutes]);
  useEffect(() => saveSession('lumi.activity', activityId), [activityId]);

  // Sync with browser back/forward.
  useEffect(() => {
    writeHistory('replaceState', screen, historyDepth());
    const onPop = (e) => {
      const s = e.state?.lumiScreen;
      setScreen(SCREENS.includes(s) ? s : 'welcome');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = useCallback((next, { replace = false } = {}) => {
    const depth = historyDepth();
    writeHistory(replace ? 'replaceState' : 'pushState', next, replace ? depth : depth + 1);
    setScreen(next);
  }, []);

  /** Go back one step inside the app; if there's nothing to go back to, go to `fallback`. */
  const back = useCallback(
    (fallback) => {
      if (historyDepth() > 0) window.history.back();
      else go(fallback, { replace: true });
    },
    [go]
  );

  // Timer lives here so it keeps running whichever screen is shown.
  const timer = useChallengeTimer({ onComplete: () => go('complete', { replace: true }) });

  // Credit each finished challenge once, in challenge-minutes (in demo mode each second counts as a minute).
  useEffect(() => {
    if (!timer.isFinished || !timer.startedAt || !timer.durationMs) return;
    setReclaimed((r) => {
      if (r.counted.includes(timer.startedAt)) return r;
      const minutes = Math.round((timer.completedMs / timer.durationMs) * (timer.minutes || DEFAULT_MINUTES));
      return { minutes: r.minutes + minutes, counted: [...r.counted, timer.startedAt].slice(-50) };
    });
  }, [timer.isFinished, timer.startedAt, timer.completedMs, timer.durationMs]);

  // Guard against landing on screens that don't make sense (e.g. via back button or refresh).
  let view = screen;
  if (view === 'active' && !timer.isActive) view = timer.isFinished ? 'complete' : 'choose';
  if (view === 'complete' && !timer.isFinished) view = 'welcome';

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.dataset.screen = view; // drives the per-screen background colour
  }, [view]);

  const startChallenge = () => {
    timer.start(activityId, getChallengeDurationMs(challengeMinutes), challengeMinutes);
    go('active');
  };
  const endEarly = () => {
    timer.endEarly();
    go('complete', { replace: true });
  };
  const restart = () => {
    timer.reset();
    go('choose');
  };

  let content;
  switch (view) {
    case 'habits':
      content = (
        <Habits
          dailyMinutes={dailyMinutes}
          onChange={setDailyMinutes}
          onBack={() => back('welcome')}
          onNext={() => go('choose')}
        />
      );
      break;
    case 'choose':
      content = (
        <ChooseChallenge
          selectedId={activityId}
          onSelect={setActivityId}
          minutes={challengeMinutes}
          onMinutesChange={setChallengeMinutes}
          onBack={() => back('habits')}
          onStart={startChallenge}
        />
      );
      break;
    case 'active':
      content = <ActiveChallenge timer={timer} onEndEarly={endEarly} onMeetLumi={() => go('lumi')} />;
      break;
    case 'lumi':
      content = (
        <MeetLumi
          timer={timer}
          onBack={() => back(timer.isActive ? 'active' : timer.isFinished ? 'complete' : 'welcome')}
          onReturnToChallenge={() => back('active')}
        />
      );
      break;
    case 'complete':
      content = (
        <Complete
          timer={timer}
          onMeetLumi={() => go('lumi')}
          onLeaderboards={() => go('leaderboard')}
          onRestart={restart}
        />
      );
      break;
    case 'leaderboard':
      content = (
        <Leaderboards
          tab={lbTab}
          onTabChange={setLbTab}
          reclaimedMinutes={reclaimed.minutes}
          profile={profile}
          onProfileChange={setProfile}
          onBack={() => back(timer.isFinished ? 'complete' : 'welcome')}
          onTakeChallenge={() => {
            if (timer.isActive) go('active');
            else {
              if (timer.isFinished) timer.reset();
              go('choose');
            }
          }}
        />
      );
      break;
    default:
      content = <Welcome onStart={() => go('habits')} onLeaderboards={() => go('leaderboard')} />;
  }

  return (
    <div className="app">
      {isDemoMode() && <div className="demo-flag">Demo mode · 1 min = 1 sec</div>}
      <div key={view} className="screen-transition">
        {content}
      </div>
    </div>
  );
}
