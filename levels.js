import { shuffle } from './lesson.js';

export const LEVELS = ['A1', 'A2', 'B1', 'B2'];
export const PASS = 0.7;

// Levels open through the Placement Check or by passing the Level Test of the one before.
export function openLevels({ level, passed }) {
  const placed = LEVELS.indexOf(level || 'A1');
  const earned = LEVELS.findLastIndex(l => passed[l]) + 1;
  return LEVELS.slice(0, Math.max(placed, earned) + 1);
}

// Ten questions spread evenly over a Level's Topics; from remembers which Topic to repeat.
export function levelTest(topics) {
  const piles = shuffle(topics).map(t => shuffle(t.exercises.filter(x => x.type === 'choose')).map(x => ({ ...x, from: t.id })));
  const questions = [];
  while (questions.length < 10 && piles.some(p => p.length)) for (const p of piles) if (p.length && questions.length < 10) questions.push(p.pop());
  return questions;
}
