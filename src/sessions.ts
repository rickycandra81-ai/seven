import { breakdownFor } from './content';
import { CANON, DAYS, isPerSide } from './data';
import { countDone, E1RM, getLoad, id, loadKey, midIdx, nextOpenDay, setsFor, P, rowName, viewOnly } from './logic';
import { SK } from './skills';
import { AppState, HistEntry, KgSeries, SessionNote } from './types';

export function logged(state: AppState, day: number) {
  return DAYS[day - 1].exs.some((_, i) => (P(state, id(day, i)).sets || 0) > 0);
}

export function sessionData(s: AppState, day: number, t: number, partial: boolean) {
  const mus: Record<string, number> = {};
  const details: NonNullable<HistEntry['details']> = [];
  const weights: Record<string, KgSeries> = {};
  let sets = 0, reps = 0, vol = 0;
  DAYS[day - 1].exs.forEach((e, i) => {
    const p = P(s, id(day, i));
    const k = p.sets || 0;
    const planned = setsFor(s, day, i);
    if (!k) {
      if (partial) details.push({ name: rowName(s, day, i), values: [], planned });
      return;
    }
    const n = p.sub || e.n;
    const values: string[] = [];
    let top = 0, estimate = 0;
    for (let j = 0; j < k; j++) {
      if (e.k) {
        values.push(`${p.secs?.[j] ?? 0} sec`);
        continue;
      }
      const kg = p.kgs?.[j] ?? getLoad(s, n);
      const r = p.reps?.[j] ?? 1;
      values.push(`${+kg.toFixed(2)} kg × ${r}`);
      top = Math.max(top, kg);
      if (kg && r) estimate = Math.max(estimate, E1RM(kg, r));
      reps += r;
      vol += kg * r * (isPerSide(n) ? 2 : 1);
    }
    const name = e.L ? SK[e.L].steps[p.lv ?? 0]?.[0] || rowName(s, day, i) : n;
    details.push({ name, values, planned });
    breakdownFor(n, e.g).forEach(([m, pc]) => {
      mus[m] = Math.round(((mus[m] || 0) + (k * pc) / 100) * 100) / 100;
    });
    sets += k;
    if (top) weights[CANON(n)] = { n, pts: [estimate ? [t, top, estimate] : [t, top]] };
  });
  const meta = s.partials[day];
  const comment = meta && { teacher: meta.teacher, note: meta.note };
  const entry: HistEntry = { t, day, sets, reps, vol, mus, partial, comment, details };
  return { entry, weights };
}

// Saved partials still use the live per-set log. Project them once for charts.
// Only finish or the week boundary commits the projection to storage.
export function recordSession(s: AppState, day: number, t: number, partial: boolean): AppState {
  const { entry, weights } = sessionData(s, day, t, partial);
  if (!entry.sets) return s;
  const hist = [...s.hist, entry].sort((a, b) => a.t - b.t).slice(-60);
  const kgHist = { ...s.kgHist };
  for (const [key, v] of Object.entries(weights)) {
    const pts = [...(kgHist[key]?.pts || []), ...v.pts].sort((a,b) => a[0] - b[0]).slice(-40);
    kgHist[key] = { n: v.n, pts };
  }
  return { ...s, hist, kgHist };
}

export function projected(s: AppState): AppState {
  let out = s;
  for (let d = 1; d <= 7; d++) {
    const m = s.partials[d];
    if (m && !s.doneDays[d]) out = recordSession(out, d, m.t, true);
  }
  return out;
}

export function savePartial(s: AppState, day: number, comment: SessionNote, t: number): AppState {
  const editing = s.partials[day]?.paused;
  if (!logged(s, day) || s.doneDays[day] || countDone(s,day) === DAYS[day - 1].exs.length) return s;
  if (!editing && (day !== s.day || s.timerId || viewOnly(s, day))) return s;
  const meta = { teacher: comment.teacher, note: comment.note.trim().slice(0,240), t: editing ? s.partials[day].t : t, paused: true };
  const partials = { ...s.partials, [day]: meta };
  if (editing) return { ...s, partials };
  return { ...s, partials, tab: 'progress', restId: null, restEndAt: null, restBetween: false, restExpired: false,
    sessionStart: null, altsOpen: null, open: null, curId: null, repsSel: {}, pressingId: null };
}

// Existing paused saves stay resumable. Newly closed days are final.
export function closePartial(s: AppState, day: number, comment: SessionNote, t: number): AppState {
  if (s.day !== day || viewOnly(s, day) || s.timerId) return s;
  const saved = savePartial(s, day, comment, t);
  if (saved === s) return s;
  const next = recordSession(saved, day, t, true);
  const partials = { ...next.partials };
  delete partials[day];
  const closed = { ...next, partials, doneDays: { ...s.doneDays, [day]: true } };
  const following = nextOpenDay(closed, day);
  return { ...closed, day: following ?? day, tab: following ? 'today' : 'progress', lockIdx: null,
    toast: { badge: 'SAVED', name: `Day ${day} · Partial workout`, line: 'See details in Progress' } };
}

export function resumeSession(s: AppState, day: number): AppState {
  const m = s.partials[day];
  if (!m?.paused || s.timerId || s.doneDays[day]) return s;
  const next: AppState = { ...s, tab: 'today', day, curId: null, open: null, altsOpen: null,
    partials: { ...s.partials, [day]: { ...m, paused: false } } };
  if (viewOnly(next,day)) return s;
  const i = midIdx(next,day);
  if (i >= 0) {
    const p = P(next, id(day,i));
    const kg = p.kgs?.[(p.sets || 0)-1];
    if (kg != null) next.loads = { ...s.loads, [loadKey(rowName(next,day,i))]: kg };
    const L = DAYS[day-1].exs[i].L;
    if (L && p.lv != null) next.skillLv = { ...s.skillLv, [L]: p.lv };
  }
  // Leave curId unset so the card advances automatically after the resumed exercise.
  return next;
}

export function finishSession(s: AppState, t: number): AppState {
  const d = s.day;
  if (s.timerId || viewOnly(s,d) || countDone(s,d) < DAYS[d-1].exs.length) return s;
  const partials = { ...s.partials };
  delete partials[d];
  return { ...recordSession(s,d,t,false), partials, celebrate: true, doneDays: { ...s.doneDays, [d]: true },
    streak: s.streak + 1, sessionStart: null, repsSel: {}, curId: null };
}
