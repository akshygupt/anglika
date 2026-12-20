const KEY = 'athina';
const empty = { step: {}, done: {}, learned: {}, goal: 0, level: '', at: 'A1', passed: {}, praised: '', days: [], cards: {}, scores: {}, stories: {}, rules: {}, slow: false };

// days: dates with activity. cards: word -> { box, due }. scores: results per Game, { at, points, seconds }.
export let progress = { ...empty };
try { progress = { ...empty, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch {} };

export const isoDay = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
export const today = () => isoDay(new Date());
export const dayNumber = iso => Date.parse(`${iso}T00:00:00Z`) / 864e5;

export function markActive() {
  if (!progress.days.includes(today())) progress.days.push(today());
  save();
}

// Works out the Streak and which Earned Games are open, from the days with activity.
export function gameState(days, now, games) {
  const milestones = games.filter(g => g.days).sort((a, b) => a.days - b.days);
  const end = dayNumber(now);
  const active = [...new Set(days)].map(dayNumber).filter(d => d <= end).sort((a, b) => a - b);
  const earned = [], locked = [];
  let run = 0, last = null;

  // A week away is safe. On day 8 one Game locks, then one more every 3 days, last earned first.
  const lock = away => {
    const open = earned.filter(id => !locked.includes(id));
    for (let n = away < 8 ? 0 : 1 + Math.floor((away - 8) / 3); n > 0 && open.length; n--) locked.push(open.pop());
  };

  for (const day of active) {
    const away = last === null ? 0 : day - last - 1;
    lock(away);
    run = away ? 1 : run + 1;
    last = day;
    if (run % 3 === 0) locked.pop();
    for (const m of milestones) if (run >= m.days && !earned.includes(m.id)) earned.push(m.id);
  }
  const away = last === null ? 0 : Math.max(0, end - last - 1);
  lock(away);
  return { streak: away ? 0 : run, away, locked, open: [...games.filter(g => !g.days).map(g => g.id), ...earned.filter(id => !locked.includes(id))] };
}

const WAIT = [1, 2, 4, 8, 16, 30];

// Remembered cards wait longer each time; forgotten ones return tomorrow.
export function rate(card, remembered, now) {
  const box = remembered ? Math.min((card?.box ?? 0) + 1, WAIT.length - 1) : 0;
  return { box, due: dayNumber(now) + WAIT[box] };
}

// Cards due for review first, then words met in Lessons, then words not met yet.
export function makeDeck(words, cards, met, now, size = 10) {
  const due = words.filter(w => cards[w.en] && cards[w.en].due <= dayNumber(now)).sort((a, b) => cards[a.en].due - cards[b.en].due);
  const fresh = words.filter(w => !cards[w.en]);
  return [...due, ...fresh.filter(w => met.has(w.en)), ...fresh.filter(w => !met.has(w.en))].slice(0, size);
}
