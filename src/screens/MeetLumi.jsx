import { Ban, Sprout, Sun } from 'lucide-react';
import { Badge, SectionLabel, Sparkle } from '../components/Decor.jsx';
import Mascot from '../components/Mascot.jsx';
import Screen from '../components/Screen.jsx';
import WaitlistButton from '../components/WaitlistButton.jsx';
import { formatClock } from '../state/format.js';

// Steps and benefits use wording from get-lumi.com / the campaign brief only.
const STEPS = [
  { title: 'Pick your apps and a time.', text: 'Choose what to hold back in the Lumi app.' },
  { title: 'Tap your phone on Lumi.', text: 'The ring lights up and a focus session starts.' },
  { title: 'Phone down.', text: 'Lumi keeps time, so endless scrolling isn’t one tap away.' },
];

const BENEFITS = [
  { icon: Ban, color: 'pink', title: 'Block distracting apps', text: 'Only the apps you pick.' },
  { icon: Sprout, color: 'mint-strong', title: 'Build healthier habits', text: 'Focus becomes a routine.' },
  { icon: Sun, color: 'amber', title: 'Feel more present', text: 'More time for what’s around you.' },
];

export default function MeetLumi({ timer, onBack, onReturnToChallenge }) {
  return (
    <Screen onBack={onBack} className="screen--lumi" footer={<WaitlistButton />}>
      {timer.isActive && (
        <button type="button" className="timer-banner" onClick={onReturnToChallenge}>
          <span className="status-pill__dot" aria-hidden="true" />
          Challenge {timer.status === 'paused' ? 'paused' : 'running'} · {formatClock(timer.remainingMs)}
          <span className="timer-banner__cta">Back</span>
        </button>
      )}

      <SectionLabel num="03">Meet Lumi</SectionLabel>
      <h1 className="title-lg">
        A smarter way to take <span className="hl">control.</span>
      </h1>
      <p className="lead">
        Lumi helps you break the cycle by blocking distracting apps, so you can focus on what really matters.
      </p>

      <div className="panel panel--rays panel--blue" role="img" aria-label="Lumi, a small physical device, next to a phone">
        <span className="panel__caption">One tap on Lumi.</span>
        <Sparkle size={26} className="panel__s1" />
        <Sparkle size={18} className="panel__s2" filled={false} />
        <span className="pow">Tap!</span>
        <Mascot size={118} glow />
        <span className="phone-shape" aria-hidden="true" />
      </div>

      <p className="body-copy">
        Lumi is a small <strong>physical device</strong> that sits on your table. Tap your phone against it to start a
        focus session. It’s designed to help restrict distracting apps, which makes stepping away from endless scrolling
        much easier.
      </p>

      <h2 className="title-md">
        Pick. Tap. <span className="tag-box tag-box--inline">Phone down.</span>
      </h2>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className="step">
            <span className="step__num">{i + 1}</span>
            <span>
              <strong>{s.title}</strong> {s.text}
            </span>
          </li>
        ))}
      </ol>

      <div className="benefits">
        {BENEFITS.map(({ icon: Icon, color, title, text }) => (
          <div key={title} className="benefit">
            <span className="benefit__icon" style={{ background: `var(--${color})` }}>
              <Icon size={22} strokeWidth={2.4} aria-hidden="true" />
            </span>
            <div>
              <p className="benefit__title">{title}</p>
              <p className="tiny muted">{text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="center">
        <Badge className="tilt-r">Lumi · Ships February 2027</Badge>
      </div>
    </Screen>
  );
}
