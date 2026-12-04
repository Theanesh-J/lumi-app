import { Copy, Share2, Trophy } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/Button.jsx';
import { Sparkle, Starburst } from '../components/Decor.jsx';
import Mascot from '../components/Mascot.jsx';
import Screen from '../components/Screen.jsx';
import WaitlistButton from '../components/WaitlistButton.jsx';
import { getActivity } from '../data/activities.js';
import { formatClock, formatReclaimed } from '../state/format.js';
import { canNativeShare, copyShareLink, nativeShare } from '../state/share.js';

export default function Complete({ timer, onMeetLumi, onLeaderboards, onRestart }) {
  const [shareStatus, setShareStatus] = useState('');
  const full = timer.status === 'done';
  const activity = getActivity(timer.activityId);

  const handleCopy = async () => {
    setShareStatus((await copyShareLink()) ? 'Link copied!' : 'Couldn’t copy. Try sharing this page’s address.');
  };
  const handleShare = async () => {
    const res = await nativeShare(timer.minutes || 20);
    if (res === 'shared') setShareStatus('Thanks for sharing!');
    else if (res === 'unsupported') handleCopy();
  };

  return (
    <Screen
      className="screen--complete"
      footer={
        <div className="stack-sm">
          <WaitlistButton />
          <button type="button" className="text-link" onClick={onMeetLumi}>
            What is Lumi?
          </button>
        </div>
      }
    >
      <div className="complete">
        <div className="panel panel--burst" aria-hidden="true">
          <Sparkle size={26} className="panel__s1" />
          <Sparkle size={20} className="panel__s2" />
          <Mascot size={120} mood="happy" />
          <Starburst size={86} className="complete__burst" color="var(--blue)" rotate={12}>
            {formatClock(timer.completedMs)}
          </Starburst>
        </div>

        <h1 className="sticker-xl">{full ? 'Well done!' : 'Nice start!'}</h1>
        <p className="tag-box tilt-l">
          You’ve reclaimed {full ? `${timer.minutes || 20} minutes` : formatReclaimed(timer.completedMs)}.
        </p>

        {activity && (
          <span className="chip chip--lg">
            <activity.icon size={18} strokeWidth={2.4} aria-hidden="true" />
            {activity.title}
          </span>
        )}

        <p className="lead">
          {full
            ? 'A small step for you, a big step for your focus.'
            : `Every minute away counts. Try the full ${timer.minutes || 20} next time.`}
        </p>

        <div className="share-row">
          {canNativeShare() && (
            <Button variant="secondary" icon={Share2} onClick={handleShare}>
              Share
            </Button>
          )}
          <Button variant="secondary" icon={Copy} onClick={handleCopy}>
            Copy link
          </Button>
        </div>
        <p className="tiny share-status" aria-live="polite">
          {shareStatus}
        </p>

        <Button variant="secondary" icon={Trophy} onClick={onLeaderboards}>
          See the leaderboards
        </Button>

        <button type="button" className="text-link" onClick={onRestart}>
          Try another challenge
        </button>
      </div>
    </Screen>
  );
}
