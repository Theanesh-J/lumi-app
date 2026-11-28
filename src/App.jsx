import { useCallback, useEffect, useState } from 'react';
import { getChallengeDurationMs, isDemoMode } from './config.js';
import ActiveChallenge from './screens/ActiveChallenge.jsx';
import ChooseChallenge from './screens/ChooseChallenge.jsx';
import Complete from './screens/Complete.jsx';
import Habits from './screens/Habits.jsx';
import MeetLumi from './screens/MeetLumi.jsx';
import Welcome from './screens/Welcome.jsx';
import { loadSession, saveSession } from './state/storage.js';
import { useChallengeTimer } from './state/useChallengeTimer.js';

const SCREENS = ['welcome', 'habits', 'choose', 'active', 'lumi', 'complete'];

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

  useEffect(() => saveSession('lumi.screen', screen), [screen]);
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

  // Guard against landing on screens that don't make sense (e.g. via back button or refresh).
  let view = screen;
  if (view === 'active' && !timer.isActive) view = timer.isFinished ? 'complete' : 'choose';
  if (view === 'complete' && !timer.isFinished) view = 'welcome';

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.dataset.screen = view; // drives the per-screen background colour
  }, [view]);

  const startChallenge = () => {
    timer.start(activityId, getChallengeDurationMs());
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
      content = <Complete timer={timer} onMeetLumi={() => go('lumi')} onRestart={restart} />;
      break;
    default:
      content = <Welcome onStart={() => go('habits')} />;
  }

  return (
    <div className="app">
      {isDemoMode() && <div className="demo-flag">Demo mode · 20s challenge</div>}
      <div key={view} className="screen-transition">
        {content}
      </div>
    </div>
  );
}
