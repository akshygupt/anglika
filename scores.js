// Seconds a relaxed player needs. Up to this time nothing is lost; at three times as long the speed share is gone.
const RELAXED = { memory: 90, matching: 80, roots: 70, math: 80, emotions: 110, sentences: 130, sounds: 60, guess: 75, list: 130, pay: 110, friends: 70, talk: 80, odd: 80, clock: 120, hidden: 120, packing: 120, mistake: 110 };
const KEEP = 50;

export function stopwatch(now = () => performance.now()) {
  let total = 0, since = null;
  return {
    start() { since ??= now(); },
    stop() { if (since !== null) total += now() - since; since = null; },
    seconds: () => Math.round((total + (since === null ? 0 : now() - since)) / 1000),
  };
}

// The share done right. Finding cards takes some luck, so ten tries for six pairs is still perfect.
export function accuracy(id, { right, total, slips }) {
  if (id === 'memory') return Math.min(1, 10 / (6 + slips));
  if (id === 'matching') return 10 / (10 + slips);
  if (id === 'hidden') return 20 / (20 + slips);
  return right / total;
}

// Out of 100. Speed is worth at most a fifth, and only of what was right, so rushing never pays.
export function points(id, share, seconds) {
  const speed = Math.min(1, Math.max(0, (3 - seconds / RELAXED[id]) / 2));
  return Math.round(100 * share * (0.8 + 0.2 * speed));
}

// Adds a result, newest last. The best one is kept even when old results are dropped.
export function addScore(list = [], result) {
  const all = [...list, result];
  if (all.length <= KEEP) return all;
  const best = bestOf(all);
  return all.filter((r, i) => r === best || i >= all.length - KEEP + 1);
}

export const bestOf = list => list.reduce((best, r) => (r.points > best.points ? r : best));

const some = n => (n === 1 ? '1 βαθμό' : `${n} βαθμούς`);

export function compare(before, now) {
  if (!before.length) return 'Η πρώτη σου βαθμολογία! Την επόμενη φορά θα δούμε πόσο προχώρησες.';
  const last = before.at(-1).points, best = bestOf(before).points;
  if (now > best) return `Νέο ρεκόρ! Πήρες ${some(now - best)} παραπάνω από το καλύτερό σου.`;
  if (now > last) return `Πήρες ${some(now - last)} παραπάνω από την προηγούμενη φορά!`;
  if (now === last) return 'Ίδια βαθμολογία με την προηγούμενη φορά. Κρατάς το επίπεδό σου!';
  return `Την προηγούμενη φορά πήρες ${last}. Δεν πειράζει, κάθε προσπάθεια σε βοηθάει!`;
}
