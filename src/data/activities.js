import { BookOpen, Brush, Footprints, Leaf, ListChecks, MessageCircle } from 'lucide-react';

export const ACTIVITIES = [
  { id: 'walk', color: 'blue', title: 'Go for a short walk', detail: 'Step outside and notice what’s around you.', icon: Footprints },
  { id: 'talk', color: 'pink', title: 'Talk to someone nearby', detail: 'A real conversation, no screens between you.', icon: MessageCircle },
  { id: 'read', color: 'purple', title: 'Read a few pages', detail: 'Pick up a book and get lost for a bit.', icon: BookOpen },
  { id: 'tidy', color: 'amber', title: 'Tidy your workspace', detail: 'Clear the desk, clear the mind.', icon: Brush },
  { id: 'still', color: 'mint-strong', title: 'Just be, distraction-free', detail: 'No feeds, no tasks. Let your mind wander.', icon: Leaf },
  { id: 'task', color: 'peach-strong', title: 'Do that thing you’ve been putting off', detail: 'A few focused minutes can make a real dent.', icon: ListChecks },
];

export const getActivity = (id) => ACTIVITIES.find((a) => a.id === id) || null;

// Shown in order as the challenge progresses.
export const ENCOURAGEMENTS = [
  'Phone down. You’ve got this.',
  'Notice how quiet it feels.',
  'Nothing you’re missing is urgent.',
  'Halfway there. Keep going.',
  'Every minute here is one you chose.',
  'Almost done. Stay with it.',
];
