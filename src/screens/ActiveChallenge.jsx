import { Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import Button from '../components/Button.jsx';
import Mascot from '../components/Mascot.jsx';
import ProgressRing from '../components/ProgressRing.jsx';
import Screen from '../components/Screen.jsx';
import { ENCOURAGEMENTS, getActivity } from '../data/activities.js';
import { formatClock } from '../state/format.js';

export default function ActiveChallenge({ timer, onEndEarly, onMeetLumi }) {
  const [confirmEnd, setConfirmEnd] = useState(false);
  const activity = getActivity(timer.activityId);
  const paused = timer.status === 'paused';
  const message =
    ENCOURAGEMENTS[Math.min(ENCOURAGEMENTS.length - 1, Math.floor(timer.progress * ENCOURAGEMENTS.length))];

  // "Tap again to end" resets itself after a few seconds — no pop-ups.
  useEffect(() => {
    if (!confirmEnd) return undefined;
    const id = setTimeout(() => setConfirmEnd(false), 4000);
    return () => clearTimeout(id);
  }, [confirmEnd]);

  return (
    <Screen
      className="screen--active"
      footer={
        <div className="stack-sm">
          <Button variant="secondary" icon={paused ? Play : Pause} onClick={paused ? timer.resume : timer.pause}>
            {paused ? 'Resume' : 'Pause'}
          </Button>
          <Button
            variant="ghost"
            className={confirmEnd ? 'is-warning' : ''}
            onClick={() => (confirmEnd ? onEndEarly() : setConfirmEnd(true))}
          >
            {confirmEnd ? 'Tap again to end the challenge' : 'End early'}
          </Button>
        </div>
      }
    >
      <div className="active">
        <span className={`status-pill ${paused ? 'is-paused' : ''}`} role="status">
          <span className="status-pill__dot" aria-hidden="true" />
          {paused ? 'Paused' : 'Challenge active'}
        </span>

        <ProgressRing progress={timer.progress}>
          <span className="timer" aria-label={`${formatClock(timer.remainingMs)} remaining`}>
            {formatClock(timer.remainingMs)}
          </span>
          <span className="timer__sub">remaining</span>
        </ProgressRing>

        {activity && (
          <span className="chip chip--lg">
            <activity.icon size={18} strokeWidth={2.4} aria-hidden="true" />
            {activity.title}
          </span>
        )}

        <div className="talk">
          <Mascot size={70} glow={!paused} />
          <p className="bubble bubble--left" aria-live="polite">
            {paused ? 'Take your time. Resume when you’re ready.' : message}
          </p>
        </div>

        <p className="note note--center">
          This is a voluntary challenge. Your phone isn’t locked, so just put it face down and walk away.
        </p>

        <button type="button" className="text-link" onClick={onMeetLumi}>
          Curious what Lumi is?
        </button>
      </div>
    </Screen>
  );
}
