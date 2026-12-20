import { shuffle } from './lesson.js';

// The first option is the right one; screens shuffle them.
const QUESTIONS = {
  A1: [
    ['My name ____ Anna.', 'is', 'are', 'am'],
    ['I ____ coffee every morning.', 'drink', 'drinks', 'drinking'],
    ['____ is the station?', 'Where', 'Who', 'Why'],
  ],
  A2: [
    ['Yesterday I ____ to the beach.', 'went', 'go', 'gone'],
    ['Look! She ____ a red dress.', 'is wearing', 'wear', 'wearing'],
    ['This book is ____ than that one.', 'better', 'good', 'best'],
    ['We ____ any milk. Can you buy some?', "don't have", "doesn't have", 'not have'],
  ],
  B1: [
    ['I have lived here ____ 2010.', 'since', 'for', 'ago'],
    ['If it rains tomorrow, we ____ at home.', 'will stay', 'stayed', 'staying'],
    ['The letter was ____ by my son.', 'written', 'wrote', 'writing'],
    ['I am looking forward to ____ you.', 'seeing', 'see', 'saw'],
  ],
};

// Ten questions, easy to hard.
export function placementQuestions() {
  const count = { A1: 3, A2: 4, B1: 3 };
  return Object.entries(count).flatMap(([level, n]) => shuffle(QUESTIONS[level]).slice(0, n)
    .map(([prompt, right, ...wrong]) => ({ level, prompt, right, options: [right, ...wrong] })));
}

// The first Level with under two thirds correct is where to start.
export function suggestLevel(answers) {
  return ['A1', 'A2', 'B1'].find(level => {
    const own = answers.filter(a => a.level === level);
    return own.filter(a => a.correct).length / own.length < 0.66;
  }) || 'B2';
}
