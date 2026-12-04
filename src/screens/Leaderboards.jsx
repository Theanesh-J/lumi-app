import { GraduationCap, Trophy, Users } from 'lucide-react';
import { useRef } from 'react';
import Button from '../components/Button.jsx';
import ProfileCard, { universityName } from '../components/ProfileCard.jsx';
import { SectionLabel } from '../components/Decor.jsx';
import Screen from '../components/Screen.jsx';
import {
  LEADERBOARD_PERIOD,
  SAMPLE_FRIENDS,
  SAMPLE_UNIVERSITIES,
  YOU_BASE_SCORE,
  rankEntries,
} from '../data/leaderboards.js';
import { formatNumber } from '../state/format.js';

const TABS = [
  { id: 'universities', label: 'Universities', icon: GraduationCap },
  { id: 'friends', label: 'Friends', icon: Users },
];

function initials(name) {
  return name
    .replace(/[^A-Za-z\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function Row({ entry, unit, kind, yourName }) {
  const label = entry.isYou && kind === 'friends' ? yourName || 'You' : entry.name;
  return (
    <li className={`lb-row ${entry.isYou ? 'is-you' : ''} ${entry.rank <= 3 ? `is-top is-top-${entry.rank}` : ''}`}>
      <span className="lb-row__rank" aria-label={`Rank ${entry.rank}`}>
        {entry.rank}
      </span>
      <span className="lb-row__avatar" aria-hidden="true">
        {kind === 'universities' ? (
          <GraduationCap size={20} strokeWidth={2.4} />
        ) : entry.isYou && !yourName ? (
          'You'
        ) : (
          initials(label) || '?'
        )}
      </span>
      <span className="lb-row__name">
        {label}
        {entry.isYou && (kind === 'universities' || yourName) && (
          <span className="lb-you-tag">{kind === 'universities' ? 'Your uni' : 'You'}</span>
        )}
      </span>
      <span className="lb-row__score">
        {formatNumber(entry.score)}
        <span className="lb-row__unit">{unit}</span>
      </span>
    </li>
  );
}

export default function Leaderboards({ tab, onTabChange, reclaimedMinutes, profile, onProfileChange, onBack, onTakeChallenge }) {
  const tabRefs = useRef({});
  const isFriends = tab === 'friends';

  const yourName = profile.name.trim();
  const yourUni = universityName(profile);

  const you = { id: 'you', name: yourName || 'You', score: YOU_BASE_SCORE + reclaimedMinutes, isYou: true };

  // Your reclaimed minutes count towards your chosen university.
  let universities = SAMPLE_UNIVERSITIES.map((u) =>
    u.id === profile.universityId ? { ...u, score: u.score + reclaimedMinutes, isYou: true } : u
  );
  if (profile.universityId === 'other' && yourUni) {
    universities = [...universities, { id: 'custom', name: yourUni, score: reclaimedMinutes, isYou: true }];
  }

  const entries = isFriends ? rankEntries([...SAMPLE_FRIENDS, you]) : rankEntries(universities);
  const yourEntry = entries.find((e) => e.isYou);
  const leader = entries[0];

  // Arrow keys move between tabs (standard tablist behaviour).
  const onKeyDown = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const idx = TABS.findIndex((t) => t.id === tab);
    const next = TABS[(idx + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
    onTabChange(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <Screen onBack={onBack} footer={<Button onClick={onTakeChallenge}>Take the Challenge</Button>}>
      <SectionLabel num="04">Leaderboards</SectionLabel>
      <h1 className="title-lg">
        Who’s taking time <span className="hl">back?</span>
      </h1>

      <ProfileCard profile={profile} onSave={onProfileChange} />

      <div className="segmented" role="tablist" aria-label="Leaderboard type" onKeyDown={onKeyDown}>
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[id] = el;
            }}
            type="button"
            role="tab"
            id={`lb-tab-${id}`}
            aria-selected={tab === id}
            aria-controls="lb-panel"
            tabIndex={tab === id ? 0 : -1}
            className={`segmented__btn ${tab === id ? 'is-active' : ''}`}
            onClick={() => onTabChange(id)}
          >
            <Icon size={18} strokeWidth={2.4} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      <section id="lb-panel" role="tabpanel" aria-labelledby={`lb-tab-${tab}`} className="lb">
        <div className="lb-summary card">
          <Trophy size={26} strokeWidth={2.4} aria-hidden="true" />
          <div>
            {isFriends ? (
              <>
                <p className="lb-summary__big">
                  {yourName ? `${yourName}, you’re` : 'You’re'} #{yourEntry.rank} of {entries.length}
                </p>
                <p className="tiny muted">
                  {reclaimedMinutes > 0
                    ? `Including the ${formatNumber(reclaimedMinutes)} min you reclaimed today.`
                    : 'Finish a challenge to climb the board.'}
                </p>
              </>
            ) : (
              <>
                {yourEntry ? (
                  <>
                    <p className="lb-summary__big">
                      {yourEntry.name} is #{yourEntry.rank} of {entries.length}
                    </p>
                    <p className="tiny muted">
                      {reclaimedMinutes > 0
                        ? `Your ${formatNumber(reclaimedMinutes)} min count towards its total.`
                        : 'Finish a challenge to add your minutes to its total.'}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="lb-summary__big">{leader.name} leads</p>
                    <p className="tiny muted">Choose your university above to play for it.</p>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        <div className="lb-head">
          <span>
            {isFriends ? 'You & friends' : 'Universities'} <span className="lb-sample">Sample data</span>
          </span>
          <span>{LEADERBOARD_PERIOD}</span>
        </div>

        <ol className="lb-list" key={tab}>
          {entries.map((e) => (
            <Row key={e.id} entry={e} unit="min" kind={tab} yourName={yourName} />
          ))}
        </ol>

        <p className="note">
          <span>
            <strong>Sample data.</strong> These names and scores are illustrative for the demo, not real results.
          </span>
        </p>
      </section>
    </Screen>
  );
}
