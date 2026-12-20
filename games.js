import { GAMES, gameSteps, money } from './game-content.js';
import { shuffle } from './lesson.js';
import { costumeFor } from './mascot.js';
import { gameState, progress, save, today } from './progress.js';
import { accuracy, addScore, bestOf, compare, points } from './scores.js';
import { fail, runSteps, screens, slip, succeed } from './steps.js';
import { clear, clearFeedback, dress, el, image, main, mascot, play, playAll, setBack, setNext, soft, sounds, tell } from './ui.js';

// Opening the site with ?preview shows every Game, so content can be reviewed.
export const preview = new URLSearchParams(location.search).has('preview');

screens.memory = s => {
  const board = el('div', { className: 'board' });
  let open = [], left = s.words.length;
  const turn = (card, up) => {
    card.classList.toggle('up', up);
    card.replaceChildren(up ? card.face.cloneNode(true) : '?');
    card.setAttribute('aria-label', up ? card.name : 'Κλειστή κάρτα');
  };
  const cards = s.words.flatMap(w => [
    { word: w, name: w.el, face: image(w.image) },
    { word: w, name: w.en, face: el('span', { lang: 'en', textContent: w.en }) },
  ]);
  for (const info of shuffle(cards)) {
    const card = Object.assign(el('button', { className: 'card' }), info);
    card.onclick = () => {
      if (card.classList.contains('up')) return;
      // A pair that doesn't match stays visible until the next tap, so there is no rush.
      if (open.length === 2) { open.forEach(c => turn(c, false)); open = []; clearFeedback(); }
      turn(card, true);
      play(card.word.en);
      open.push(card);
      if (open.length < 2) return;
      if (open[0].word === open[1].word) {
        open.forEach(c => c.classList.add('good'));
        open = [];
        if (!--left) return succeed();
        tell('good', `${card.word.en} = ${card.word.el}`);
      } else {
        slip();
        tell('wrong', 'Δεν ταιριάζουν', 'Κοίτα τες όση ώρα θέλεις και μετά άνοιξε άλλη κάρτα.');
      }
    };
    turn(card, false);
    board.append(card);
  }
  main.append(el('h1', { textContent: 'Βρες την εικόνα και τη λέξη της' }), board);
};

screens.matching = s => {
  let chosen = null, left = s.words.length;
  const make = (text, word, lang) => {
    const button = Object.assign(el('button', { className: 'option', lang, textContent: text }), { word });
    button.onclick = () => {
      clearFeedback();
      if (lang === 'en') play(word.en);
      if (!chosen || chosen.lang === lang) {
        chosen?.classList.remove('chosen');
        chosen = button;
        return button.classList.add('chosen');
      }
      const other = chosen;
      chosen = null;
      other.classList.remove('chosen');
      if (other.word !== word) {
        slip();
        const english = lang === 'en' ? word : other.word, greek = lang === 'en' ? other.word : word;
        return tell('wrong', 'Παραλίγο!', `Το «${english.en}» σημαίνει «${english.el}». Το «${greek.el}» στα αγγλικά είναι «${greek.en}».`);
      }
      [button, other].forEach(b => { b.disabled = true; b.classList.add('good'); });
      if (!--left) succeed(); else tell('good', `${word.en} = ${word.el}`);
    };
    return button;
  };
  const english = shuffle(s.words).map(w => make(w.en, w, 'en')), greek = shuffle(s.words).map(w => make(w.el, w, 'el'));
  main.append(el('h1', { textContent: 'Ταίριαξε τις λέξεις' }),
    el('div', { className: 'options pairs' }, ...english.flatMap((b, i) => [b, greek[i]])));
};

screens.shelf = s => {
  const chosen = new Set(), names = s.items.map(w => w.en);
  const shelf = el('div', { className: 'board' });
  for (const word of s.shelf) {
    const item = el('button', { className: 'card up' }, image(word.image));
    item.setAttribute('aria-label', word.el);
    item.setAttribute('aria-pressed', 'false');
    item.onclick = () => {
      if (!chosen.delete(word)) chosen.add(word);
      item.classList.toggle('good', chosen.has(word));
      item.setAttribute('aria-pressed', chosen.has(word));
      if (chosen.size === s.items.length) setNext('Έλεγχος', check); else setNext(null);
    };
    shelf.append(item);
  }
  const lock = on => [...shelf.children].forEach(b => { b.disabled = on; });
  function check() {
    lock(true);
    if (s.items.every(w => chosen.has(w))) return succeed();
    fail(`Η λίστα έλεγε: ${s.items.map(w => `${w.en} (${w.el})`).join(', ')}.`, () => {
      chosen.clear();
      lock(false);
      [...shelf.children].forEach(b => { b.classList.remove('good'); b.setAttribute('aria-pressed', 'false'); });
    });
  }
  main.append(el('h1', { textContent: `Άκουσε και βρες ${s.items.length} πράγματα` }),
    el('div', { className: 'sounds' }, soft('🔊 Άκουσε τη λίστα', () => playAll(names))), shelf);
  playAll(names);
};

screens.pay = s => {
  let total = 0;
  const shown = el('p', { className: 'word center' });
  const update = amount => {
    total = amount;
    shown.textContent = money(total);
    if (total) setNext('Πλήρωσε', check); else setNext(null);
  };
  const coins = el('div', { className: 'board' }, ...[1000, 500, 200, 100, 50, 20].map(value => el('button', {
    className: `card up ${value >= 500 ? 'note' : 'coin'}`, textContent: money(value), onclick: () => update(total + value),
  })));
  const reset = soft('Ξανά από το μηδέν', () => update(0));
  const lock = on => [...coins.children, reset].forEach(b => { b.disabled = on; });
  function check() {
    lock(true);
    if (total === s.cents) return succeed();
    fail(`Το «${s.text}» είναι ${money(s.cents)}. Εσύ έδωσες ${money(total)}.`, () => { lock(false); update(0); });
  }
  main.append(el('h1', { textContent: 'Πόσα πρέπει να δώσεις;' }), sounds(s.audio), shown, coins, el('div', { className: 'sounds' }, reset));
  update(0);
  play(s.audio);
};

const leave = () => location.assign('#/games');

const dateOf = r => new Date(r.at).toLocaleDateString('el-GR', { day: 'numeric', month: 'short', year: 'numeric' });
const timeOf = r => `${Math.floor(r.seconds / 60)}:${String(r.seconds % 60).padStart(2, '0')}`;

// The latest five results, newest first; the star marks the best.
function scoreBoard(list) {
  const best = bestOf(list), cell = (tag, text) => el(tag, { textContent: text });
  return el('div', { className: 'panel' }, el('h2', { textContent: 'Οι βαθμοί μου' }),
    el('table', { className: 'scores' },
      el('thead', {}, el('tr', {}, ...['Ημερομηνία', 'Χρόνος', 'Βαθμοί'].map(t => cell('th', t)))),
      el('tbody', {}, ...list.slice(-5).reverse().map((r, i) => el('tr', { className: i ? '' : 'now' },
        cell('td', dateOf(r)), cell('td', timeOf(r)), cell('td', `${r === best ? '★ ' : ''}${r.points}`))))),
    el('p', { textContent: `★ Το καλύτερό σου: ${best.points}, στις ${dateOf(best)}` }));
}

function playGame(game, topics) {
  const steps = gameSteps(game.id, topics);
  dress(costumeFor(game.id));
  runSteps(steps, { oneWay: true, exit: leave, finish: (right, { seconds, slips }) => {
    const before = progress.scores[game.id] || [], total = steps.length;
    const result = { at: Date.now(), points: points(game.id, accuracy(game.id, { right, total, slips }), seconds), seconds };
    const list = progress.scores[game.id] = addScore(before, result);
    save();
    clear();
    setBack(leave);
    const pairs = { memory: 6, matching: 10 }[game.id];
    main.append(el('div', { className: 'center' }, el('div', { className: 'result' }, mascot('happy', '', 'party'), el('div', {},
      el('h1', { className: 'pixel', textContent: result.points < 50 ? 'Τέλος!' : 'Μπράβο!' }),
      el('p', { className: 'points' }, el('strong', { textContent: result.points }), ' από 100'))),
      el('p', { textContent: compare(before, result.points) }),
      el('p', { className: 'greek', textContent: pairs ? `Βρήκες ${pairs} ζευγάρια. Λάθος δοκιμές: ${slips}.` : `Σωστά με την πρώτη: ${right} από ${total}.` })),
    scoreBoard(list),
    el('p', { className: 'count', textContent: 'Οι βαθμοί βγαίνουν κυρίως από τα σωστά και λίγο από τον χρόνο. Όσο διαβάζεις μια εξήγηση, ο χρόνος σταματάει.' }),
    el('div', { className: 'sounds' }, soft('Άλλο παιχνίδι', leave)));
    setNext('Παίξε ξανά', () => playGame(game, topics));
  } });
}

export const currentState = () => gameState(progress.days, today(), GAMES);

export function openGame(id, topics) {
  const game = GAMES.find(g => g.id === id);
  if (!game || !(preview || currentState().open.includes(id))) return false;
  playGame(game, topics);
  return true;
}

export function showGames() {
  const { open, locked, streak } = currentState();
  main.append(el('h1', { className: 'pixel', textContent: 'Παιχνίδια' }));
  if (locked.length) main.append(el('div', { className: 'panel' }, 'Καλώς ήρθες πίσω! Κάθε 3 μέρες στη σειρά ανοίγει ξανά ένα παιχνίδι.'));
  main.append(el('div', { className: 'topics' }, ...GAMES.map(g => {
    if (preview || open.includes(g.id)) return el('a', { className: 'topic', href: `#/games/${g.id}` }, image(g.image), g.title, el('span', { className: 'count', textContent: g.text }));
    const when = locked.includes(g.id) ? 'Κλείδωσε για λίγο' : `Ανοίγει στις ${g.days} μέρες στη σειρά. Είσαι στις ${streak}.`;
    return el('div', { className: 'topic locked' }, image(g.image), `🔒 ${g.title}`, el('span', { className: 'count', textContent: when }));
  })));
}
