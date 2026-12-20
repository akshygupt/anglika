import { shuffle } from './lesson.js';
import { placementQuestions, suggestLevel } from './placement-content.js';
import { progress, save } from './progress.js';
import { clear, el, main, mascot, setBack, setBar, setNext, soft } from './ui.js';

const RESULTS = {
  A1: 'Ξεκινάμε από τα βασικά, βήμα βήμα.',
  A2: 'Θυμάσαι ήδη αρκετά! Σε περιμένουν τα μαθήματα A2.',
  B1: 'Τα πας πολύ καλά! Σε περιμένουν τα μαθήματα B1.',
  B2: 'Εντυπωσιακό! Σε περιμένουν τα μαθήματα B2.',
};

export function showPlacement(done) {
  const finish = level => { progress.level = level; progress.at = level; save(); done(); };

  function ask() {
    clear();
    setBack(() => history.back());
    main.append(el('div', { className: 'center' }, mascot('think', 'large', 'detective'),
      el('h1', { textContent: 'Θέλεις να κάνεις ένα μικρό τεστ για να δούμε το επίπεδό σου;' }),
      el('p', { className: 'greek', textContent: 'Είναι 10 ερωτήσεις, χωρίς βαθμούς και χωρίς βιασύνη.' })),
    el('div', { className: 'options' }, ...[['Ναι, πάμε!', 'Θα βρούμε το επίπεδό σου', check], ['Όχι, ευχαριστώ', 'Ξεκινάμε από την αρχή', () => finish('A1')]]
      .map(([title, text, onclick]) => el('button', { className: 'option goal', onclick }, el('strong', { textContent: title }), text))));
  }

  function check() {
    const questions = placementQuestions(), answers = [];
    const show = () => {
      if (answers.length === questions.length) return result(suggestLevel(answers));
      const q = questions[answers.length];
      const answer = text => { answers.push({ level: q.level, correct: text === q.right }); show(); };
      clear();
      setBack(ask);
      setBar(answers.length / questions.length * 100);
      main.append(el('h1', { textContent: 'Τι λείπει;' }), el('p', { className: 'english', lang: 'en', textContent: q.prompt }),
        el('div', { className: 'options' }, ...shuffle(q.options).map(text => el('button', { className: 'option', lang: 'en', textContent: text, onclick: () => answer(text) }))),
        el('div', { className: 'sounds' }, soft('Δεν ξέρω', () => answer(null))));
    };
    show();
  }

  function result(level) {
    clear();
    setBack(ask);
    main.append(el('div', { className: 'center' }, mascot('happy', 'large', 'teacher'), el('h1', { textContent: `Το επίπεδό σου είναι περίπου ${level}` }),
      el('p', { textContent: RESULTS[level] }),
      level === 'A1' ? '' : el('p', { className: 'greek', textContent: 'Τα πιο εύκολα επίπεδα μένουν ανοιχτά για επανάληψη.' })));
    setNext('Συνέχισε', () => finish(level));
  }
  ask();
}
