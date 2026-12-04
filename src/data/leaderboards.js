/*
 * SAMPLE DATA — there is no backend yet. Replace these arrays with real results
 * (e.g. fetched JSON) when a data source exists. The UI labels this as sample data.
 *
 * Score = minutes reclaimed (phone-free challenge minutes) this week.
 * Friends show first name + initial only; the app collects no personal details.
 */
export const LEADERBOARD_PERIOD = 'This week';

export const SAMPLE_UNIVERSITIES = [
  { id: 'ucl', name: 'UCL', score: 18420 },
  { id: 'kcl', name: 'King’s College London', score: 16980 },
  { id: 'qmul', name: 'Queen Mary University of London', score: 15240 },
  { id: 'city', name: 'City St George’s, University of London', score: 14860 },
  { id: 'lse', name: 'LSE', score: 12310 },
  { id: 'imperial', name: 'Imperial College London', score: 11975 },
  { id: 'manchester', name: 'University of Manchester', score: 10440 },
  { id: 'leeds', name: 'University of Leeds', score: 9820 },
];

export const SAMPLE_FRIENDS = [
  { id: 'f1', name: 'Aisha K.', score: 180 },
  { id: 'f2', name: 'Tom R.', score: 140 },
  { id: 'f3', name: 'Priya S.', score: 120 },
  { id: 'f4', name: 'Josh M.', score: 80 },
  { id: 'f5', name: 'Zara L.', score: 60 },
  { id: 'f6', name: 'Omar B.', score: 20 },
];

/** Starting score for "You" before any challenges this session. */
export const YOU_BASE_SCORE = 100;

/** Sort by score (desc) and assign standard competition ranks (1, 2, 2, 4). */
export function rankEntries(entries) {
  const sorted = [...entries].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  let lastScore = null;
  let lastRank = 0;
  return sorted.map((e, i) => {
    const rank = e.score === lastScore ? lastRank : i + 1;
    lastScore = e.score;
    lastRank = rank;
    return { ...e, rank };
  });
}
