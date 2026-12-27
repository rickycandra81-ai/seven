import { AppState } from './types';

export const supports = 'Place two stable, flat-sided dumbbells on a non-slip floor. Grip them beside your hips, straighten your elbows and press your shoulders down.';
export const levels = [
  { name: 'Tuck L-sit', cue: 'Lift your hips and feet. Draw your knees toward your chest and hold.' },
  { name: 'One-leg L-sit', cue: 'From a tuck, extend one leg forward. Switch sides on the next set.' },
  { name: 'Low L-sit', cue: 'Straighten both legs in front of you. Keep your heels off the floor and below hip height.' },
  { name: 'Full L-sit', cue: 'Straighten both knees and raise your legs parallel to the floor. Keep your hips between your hands.' },
];

export function completedSession(s: AppState, day: number) {
  if (!s.doneDays[day]) return;
  return s.hist.find(h => h.day === day && !h.partial && h.t >= (s.weekStart ?? Infinity));
}

// The optional holds belong to the completed session, outside the ten main rows.
export function recordLSit(s: AppState, day: number, t: number, level: number, seconds: number, setIndex: number): AppState {
  const h = completedSession(s,day);
  if (!h || h.t !== t || s.timerId || !Number.isInteger(level) || !levels[level] ||
      !Number.isSafeInteger(seconds) || seconds < 1 || (h.lSit?.length ?? 0) !== setIndex) return s;
  const name = levels[level].name;
  const updated = { ...h, lSit: [...(h.lSit ?? []), { level, seconds }] };
  return {
    ...s, hist: s.hist.map(row => row === h ? updated : row),
    holdBest: { ...s.holdBest, [name]: Math.max(s.holdBest[name] || 0, seconds) },
    skillLv: { ...s.skillLv, LSIT: level },
  };
}
