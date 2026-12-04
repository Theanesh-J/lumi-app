import { Pencil, UserRound } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_UNIVERSITIES } from '../data/leaderboards.js';
import Button from './Button.jsx';

export const EMPTY_PROFILE = { name: '', universityId: '', customUniversity: '' };
const OTHER = 'other';

/** Name of the user's chosen university ('' if none). */
export function universityName(profile) {
  if (profile.universityId === OTHER) return profile.customUniversity.trim();
  return SAMPLE_UNIVERSITIES.find((u) => u.id === profile.universityId)?.name || '';
}

const clean = (s, max) => s.replace(/[<>]/g, '').replace(/\s+/g, ' ').trimStart().slice(0, max);

/**
 * Optional name + university for the leaderboards.
 * Kept in this browser tab only (sessionStorage) and never sent anywhere.
 */
export default function ProfileCard({ profile, onSave }) {
  const hasProfile = Boolean(profile.name || universityName(profile));
  const [editing, setEditing] = useState(!hasProfile);
  const [draft, setDraft] = useState(profile);

  const startEdit = () => {
    setDraft(profile);
    setEditing(true);
  };

  const submit = (e) => {
    e.preventDefault();
    onSave({
      name: draft.name.trim(),
      universityId: draft.universityId,
      customUniversity: draft.universityId === OTHER ? draft.customUniversity.trim() : '',
    });
    setEditing(false);
  };

  if (!editing) {
    return (
      <div className="profile profile--compact card">
        <span className="profile__icon" aria-hidden="true">
          <UserRound size={22} strokeWidth={2.4} />
        </span>
        <div className="profile__summary">
          <p className="profile__name">{profile.name || 'You'}</p>
          <p className="tiny muted">{universityName(profile) || 'No university chosen'}</p>
        </div>
        <button type="button" className="icon-btn" onClick={startEdit} aria-label="Edit your name and university">
          <Pencil size={18} />
        </button>
      </div>
    );
  }

  const otherMissing = draft.universityId === OTHER && !draft.customUniversity.trim();

  return (
    <form className="profile card" onSubmit={submit}>
      <p className="profile__title">Join the leaderboard</p>
      <p className="tiny muted">Optional. Saved on this device for this visit only, never sent anywhere.</p>

      <label className="field">
        <span className="field__label">Your name</span>
        <input
          className="field__input"
          type="text"
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: clean(e.target.value, 24) })}
          placeholder="e.g. Sam K."
          autoComplete="nickname"
          maxLength={24}
        />
        <span className="field__hint">First name or a nickname is best.</span>
      </label>

      <label className="field">
        <span className="field__label">Your university</span>
        <select
          className="field__input field__select"
          value={draft.universityId}
          onChange={(e) => setDraft({ ...draft, universityId: e.target.value })}
        >
          <option value="">Choose your university</option>
          {SAMPLE_UNIVERSITIES.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
          <option value={OTHER}>Other (not listed)</option>
        </select>
      </label>

      {draft.universityId === OTHER && (
        <label className="field">
          <span className="field__label">University name</span>
          <input
            className="field__input"
            type="text"
            value={draft.customUniversity}
            onChange={(e) => setDraft({ ...draft, customUniversity: clean(e.target.value, 60) })}
            placeholder="Type your university"
            maxLength={60}
          />
        </label>
      )}

      <div className="profile__actions">
        <Button type="submit" disabled={otherMissing}>
          Save
        </Button>
        {hasProfile && (
          <Button variant="ghost" onClick={() => setEditing(false)}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
