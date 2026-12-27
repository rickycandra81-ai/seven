import { AppState } from './types';

export const supports = 'Gunakan dua dumbbell bersisi datar yang stabil di lantai antiselip. Pegang di samping pinggul, luruskan siku dan tekan bahu ke bawah.';
export const levels = [
  { name: 'Tuck L-sit', cue: 'Angkat pinggul dan kedua kaki. Tarik lutut ke dada dan tahan.' },
  { name: 'One-leg L-sit', cue: 'Dari tuck, luruskan satu kaki ke depan. Ganti sisi pada set berikutnya.' },
  { name: 'Low L-sit', cue: 'Luruskan kedua kaki ke depan. Tahan tumit di atas lantai, lebih rendah dari pinggul.' },
  { name: 'Full L-sit', cue: 'Luruskan kedua lutut dan angkat kaki sejajar lantai. Pertahankan pinggul di antara tangan.' },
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
