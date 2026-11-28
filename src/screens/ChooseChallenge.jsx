import { Shuffle } from 'lucide-react';
import { useRef } from 'react';
import Button from '../components/Button.jsx';
import { SectionLabel } from '../components/Decor.jsx';
import Screen from '../components/Screen.jsx';
import { ACTIVITIES } from '../data/activities.js';

export default function ChooseChallenge({ selectedId, onSelect, onBack, onStart }) {
  const listRef = useRef(null);

  const surprise = () => {
    const options = ACTIVITIES.filter((a) => a.id !== selectedId);
    const pick = options[Math.floor(Math.random() * options.length)];
    onSelect(pick.id);
    requestAnimationFrame(() => {
      listRef.current?.querySelector(`[data-id="${pick.id}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  };

  return (
    <Screen
      onBack={onBack}
      footer={
        <Button onClick={onStart} disabled={!selectedId}>
          {selectedId ? 'Start Challenge' : 'Pick an activity to start'}
        </Button>
      }
    >
      <SectionLabel num="02">The challenge</SectionLabel>
      <h1 className="title-lg">
        20-Minute <span className="hl">Phone-Free</span> Challenge
      </h1>
      <p className="lead">Put your phone away and complete a simple real-world task.</p>

      <Button variant="secondary" icon={Shuffle} onClick={surprise}>
        Surprise me
      </Button>

      <div className="activity-list" role="radiogroup" aria-label="Choose an activity" ref={listRef}>
        {ACTIVITIES.map(({ id, title, detail, icon: Icon, color }) => {
          const selected = id === selectedId;
          return (
            <button
              key={id}
              data-id={id}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`activity ${selected ? 'is-selected' : ''}`}
              onClick={() => onSelect(id)}
            >
              <span className="activity__icon" style={{ background: `var(--${color})` }}>
                <Icon size={22} strokeWidth={2.4} aria-hidden="true" />
              </span>
              <span className="activity__text">
                <span className="activity__title">{title}</span>
                <span className="activity__detail">{detail}</span>
              </span>
              <span className="activity__radio" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </Screen>
  );
}
