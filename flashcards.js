import { orderQuestion } from './lesson.js';
import { makeDeck, markActive, progress, rate, save, today } from './progress.js';
import { runSteps } from './steps.js';
import { clear, dress, el, main, mascot, picture, play, setBack, setBar, setNext, showBuddy, soft, sounds, trickOf } from './ui.js';

const home = () => location.assign('#/');
const remembered = () => Object.values(progress.cards).filter(c => c.box > 0).length;

export function showFlashcards(topics) {
  const words = [...new Map(topics.flatMap(t => t.words).map(w => [w.en, w])).values()];
  const met = new Set(Object.keys(progress.learned).map(key => key.split('/')[1]));
  const deck = makeDeck(words, progress.cards, met, today());
  const rated = new Set();
  let at = 0;
  dress('wizard');

  function end() {
    clear();
    setBack(home);
    main.append(el('div', { className: 'center' }, mascot('happy', 'large', 'party'),
      el('h1', { className: 'pixel', textContent: deck.length ? 'Τέλος για τώρα!' : 'Δεν έχεις κάρτες για σήμερα' }),
      el('p', { textContent: `Λέξεις που θυμάσαι: ${remembered()}. Οι υπόλοιπες θα ξανάρθουν.` }),
      deck.length ? soft('Κι άλλες κάρτες', () => showFlashcards(topics)) : ''));
    setNext('Αρχική', home);
  }

  function answer(word, knew) {
    // The first answer decides when the card returns; a forgotten card is shown once more today.
    if (!rated.has(word.en)) {
      rated.add(word.en);
      progress.cards[word.en] = rate(progress.cards[word.en], knew, today());
      save();
      if (!knew) deck.push(word);
    }
    markActive();
    at++;
    show();
  }

  function show(flipped = false) {
    if (at >= deck.length) return end();
    const word = deck[at];
    clear();
    setBack(home);
    setBar(at / deck.length * 100);
    showBuddy(flipped ? 'Πες την αλήθεια! Όσες ξέχασες θα σου τις ξαναφέρω αύριο.' : 'Σκέψου πρώτα την απάντηση και μετά γύρισε την κάρτα.');
    if (!flipped) {
      main.append(el('button', { className: 'flash', onclick: () => show(true) }, picture(word.image), el('span', { className: 'word', lang: 'en', textContent: word.en })), sounds(word.en),
        el('p', { className: 'greek center', textContent: 'Θυμάσαι τι σημαίνει;' }));
      setNext('Γύρισε την κάρτα', () => show(true));
      return play(word.en);
    }
    const task = orderQuestion(word.example, word.exampleEl);
    main.append(
      el('div', { className: 'flash' }, el('p', { className: 'word', textContent: word.el }), el('p', { className: 'greek', lang: 'en', textContent: word.en }),
        el('p', { className: 'english', lang: 'en', textContent: word.example }), el('p', { className: 'greek', textContent: word.exampleEl })), trickOf(word.trick),
      el('div', { className: 'sounds' }, soft('🔊 Άκουσε τη φράση', () => play(word.example)),
        task ? soft('Φτιάξε την πρόταση', () => runSteps([task], { exit: () => show(true), finish: () => show(true) })) : ''),
      el('div', { className: 'options pairs' },
        el('button', { className: 'option', textContent: 'Δεν το θυμόμουν', onclick: () => answer(word, false) }),
        el('button', { className: 'option good', textContent: 'Το θυμόμουν', onclick: () => answer(word, true) })));
  }
  show();
}
