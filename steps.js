import { checkOrder, fillFrame, shuffle, spoken } from './lesson.js';
import { markActive } from './progress.js';
import { stopwatch } from './scores.js';
import { clear, clearFeedback, el, image, langOf, main, mascot, phrase, picture, play, setBack, setBar, setNext, showBuddy, soft, sounds, tell, trickOf } from './ui.js';

let run;

const oneOf = list => list[Math.floor(Math.random() * list.length)];
const PRAISE = ['Σωστά!', 'Τέλεια!', 'Μπράβο!', 'Ακριβώς!', 'Το βρήκες!'];
const ENCOURAGE = ['Παραλίγο!', 'Καλή προσπάθεια!', 'Κοντά είσαι!'];

function hintFor(s) {
  if (s.tip || s.trick) return s.tip || s.trick;
  if (s.clues) return 'Πάτα «Κι άλλο στοιχείο» όσες φορές χρειαστείς.';
  if (s.type === 'choose' && s.question === 'Τι απαντάς;') return 'Φαντάσου ότι κάποιος σου μιλάει. Τι θα του έλεγες;';
  if (s.type === 'choose' && s.hint) return 'Διάβασε πρώτα τα ελληνικά. Ποια λέξη τους λείπει από τα αγγλικά;';
  if (s.type === 'choose' && s.audio) return 'Πάτα «Πιο αργά» και άκουσε άλλη μία φορά.';
  if (s.type === 'order') return s.question ? 'Σκέψου πρώτα ποια λέξη είναι η χειρότερη απ’ όλες.' : 'Ξεκίνα με κεφαλαίο γράμμα και τέλειωσε με τελεία ή ερωτηματικό.';
  return {
    word: 'Πες τη λέξη δυνατά τρεις φορές. Έτσι τη θυμάσαι πιο εύκολα!',
    phrase: 'Κλείσε τα μάτια, άκουσε τη φράση και πες την μαζί μου.',
    build: 'Εδώ δεν υπάρχει λάθος! Πάτα όλες τις επιλογές και άκουσέ τες.',
    message: 'Γράψε κάτι μικρό. Ακόμα και τρεις λέξεις είναι υπέροχες!',
    memory: 'Πες δυνατά πού είδες κάθε κάρτα. Βοηθάει τη μνήμη!',
    matching: 'Ξεκίνα από τις λέξεις που ξέρεις σίγουρα.',
    clock: 'Το «past» σημαίνει «και» και το «to» σημαίνει «παρά». Βάλε πρώτα την ώρα και μετά τα λεπτά.',
    hidden: 'Πες τη λέξη αργά και σκέψου με ποιον ήχο ξεκινάει. Αν διστάζεις, πάτα «Άκουσε».',
    mistake: 'Διάβασε την πρόταση δυνατά. Σε ποια λέξη σκοντάφτεις;',
    shelf: 'Φαντάσου κάθε πράγμα μέσα στο καλάθι σου καθώς το ακούς.',
    pay: 'Ξεκίνα από το μεγαλύτερο χαρτονόμισμα και συμπλήρωσε με κέρματα.',
  }[s.type] || 'Διάλεξε αυτό που σου φαίνεται πιο σωστό. Αν κάνεις λάθος, θα το δούμε μαζί!';
}

// Time counts only while the Learner is answering: not during an Explanation or with the app in the background.
function tick(on) {
  run.ticking = on;
  if (on && !document.hidden) run.clock.start(); else run.clock.stop();
}
document.addEventListener('visibilitychange', () => run && tick(run.ticking));

// For games where a wrong try doesn't stop the play.
export const slip = () => { run.slips++; };

// Shows steps one after another. Options: start, exit, finish(score, { seconds, slips }), moved(step), learned(word), missed(step),
// pause(next) returning true to hold, and oneWay to make the back arrow leave at once.
export function runSteps(steps, options) {
  run = { steps, step: options.start || 0, score: 0, misses: 0, slips: 0, clock: stopwatch(), ...options };
  show();
}

function go(step) {
  run.step = step;
  run.misses = 0;
  run.moved?.(step);
  show();
}

function show() {
  const { steps, step } = run;
  clear();
  setBar(step / Math.max(steps.length - 1, 1) * 100);
  setBack(step && !run.oneWay ? () => go(step - 1) : run.exit);
  showBuddy(hintFor(steps[step]));
  screens[steps[step].type](steps[step]);
  tick(true);
}

export function forward() {
  const to = run.step + 1;
  if (to >= run.steps.length) {
    tick(false);
    return run.finish(run.score, { seconds: run.clock.seconds(), slips: run.slips });
  }
  if (!run.pause?.(() => go(to), to)) go(to);
}

// note: something worth knowing even after a right answer.
export function succeed(say, note) {
  tick(false);
  tell('good', run.misses ? 'Τα κατάφερες!' : oneOf(PRAISE), note);
  if (say) play(say);
  if (!run.misses) run.score++;
  const word = run.steps[run.step].learns;
  if (word) run.learned?.(word);
  markActive();
  setNext('Συνέχισε', forward);
}

export function fail(why, retry) {
  tick(false);
  if (!run.misses) run.missed?.(run.steps[run.step]);
  tell('wrong', run.misses++ ? 'Ας το δούμε μαζί!' : oneOf(ENCOURAGE), why);
  setNext('Δοκίμασε ξανά', () => {
    clearFeedback();
    setNext(null);
    retry();
    tick(true);
    main.focus();
  });
}

export const screens = {
  intro(s) {
    main.append(el('div', { className: 'center' }, mascot('wow', 'large'), el('h1', { className: 'pixel', textContent: s.title }), el('p', { textContent: s.text })));
    setNext('Ξεκίνα', forward);
  },

  word(s) {
    main.append(
      el('div', { className: 'center' }, picture(s.image),
        el('h1', { className: 'word', lang: 'en', textContent: s.en }),
        el('p', { className: 'greek', textContent: s.el }), sounds(s.en)),
      el('div', { className: 'panel' },
        el('p', { className: 'english', lang: 'en', textContent: s.example }),
        el('p', { className: 'greek', textContent: s.exampleEl }),
        soft('🔊 Άκουσε τη φράση', () => play(s.example))), trickOf(s.trick));
    setNext('Συνέχισε', forward);
    play(s.en);
  },

  rule(s) {
    main.append(el('h1', { textContent: s.title }), el('div', { className: 'panel' }, ...s.explain.map(text => el('p', { textContent: text }))),
      ...s.examples.map(x => el('div', { className: 'example' }, phrase(x.en), el('p', { className: 'greek', textContent: x.el }))), trickOf(s.trick));
    setNext('Πάμε για εξάσκηση', forward);
  },

  phrase(s) {
    main.append(el('div', { className: 'center' }, mascot('idle', 'large')), el('div', { className: 'panel center says' },
      el('h1', { className: 'english', lang: 'en', textContent: s.en }),
      el('p', { className: 'greek', textContent: s.el }), sounds(s.en)));
    setNext('Συνέχισε', forward);
    play(s.en);
  },

  choose(s) {
    main.append(el('h1', { textContent: s.question }));
    if (s.before) main.append(el('div', { className: 'before', lang: 'en' }, ...s.before.map((text, i) => el('p', { className: i ? 'mine' : '', textContent: text }))));
    if (s.prompt) main.append(el('p', { className: 'english', lang: 'en', textContent: s.prompt }));
    if (s.hint) main.append(el('p', { className: 'greek', textContent: s.hint }));
    if (s.audio) { main.append(sounds(s.audio)); play(s.audio); }
    if (s.clues) {
      const clues = el('div'), waiting = [...s.clues];
      const more = soft('Κι άλλο στοιχείο', () => {
        const clue = waiting.shift();
        clues.append(phrase(clue));
        more.hidden = !waiting.length;
        play(clue);
      });
      main.append(clues, el('div', { className: 'sounds' }, more));
      more.click();
    }
    const pictures = Boolean(s.options[0].image);
    const list = el('div', { className: `options ${pictures ? 'pictures' : ''} ${s.look || ''}` });
    for (const option of shuffle(s.options)) {
      const button = el('button', { className: 'option' });
      if (pictures) button.append(image(option.image), option.label);
      else { button.lang = langOf(option.text); button.append(el('span', { textContent: option.text })); }
      button.onclick = () => {
        const all = [...list.children];
        all.forEach(b => { b.disabled = true; });
        button.classList.add(option.correct ? 'good' : 'wrong');
        if (option.correct) return succeed(s.say ?? spoken(s), option.note);
        fail(option.why, () => {
          all.forEach(b => { b.disabled = false; });
          button.classList.remove('wrong');
        });
      };
      list.append(button);
    }
    main.append(list);
  },

  order(s) {
    const line = el('div', { className: 'line' }), tiles = el('div', { className: 'tiles' });
    const all = () => [...line.children, ...tiles.children];
    for (const word of shuffle(s.words)) {
      const tile = el('button', { className: 'tile', lang: 'en', textContent: word });
      tile.onclick = () => {
        (tile.parentNode === line ? tiles : line).append(tile);
        tile.focus();
        if (tiles.children.length) setNext(null); else setNext('Έλεγχος', check);
      };
      tiles.append(tile);
    }
    function check() {
      all().forEach(t => { t.disabled = true; });
      const result = checkOrder(s, [...line.children].map(t => t.textContent));
      if (result.correct) return succeed(s.say ?? s.words.join(' '));
      fail(result.why, () => {
        all().forEach(t => { t.disabled = false; });
        tiles.append(...line.children);
      });
    }
    main.append(el('h1', { textContent: s.question || 'Βάλε τις λέξεις στη σειρά' }), el('p', { className: 'greek', textContent: s.hint }), line, tiles);
  },

  build(s) {
    const english = el('p', { className: 'english', lang: 'en', textContent: s.frame });
    const greek = el('p', { className: 'greek', textContent: 'Διάλεξε πώς θα τελειώσει η πρόταση.' });
    const list = el('div', { className: 'options pairs' });
    for (const option of s.options) {
      const button = el('button', { className: 'option', lang: 'en', textContent: option.en });
      button.setAttribute('aria-pressed', 'false');
      button.onclick = () => {
        for (const b of list.children) {
          b.classList.toggle('good', b === button);
          b.setAttribute('aria-pressed', b === button);
        }
        english.textContent = fillFrame(s.frame, option.en);
        greek.textContent = option.el;
        play(english.textContent);
        setNext('Συνέχισε', forward);
      };
      list.append(button);
    }
    const panel = el('div', { className: 'panel center' }, english, greek);
    panel.setAttribute('aria-live', 'polite');
    main.append(el('h1', { textContent: 'Φτιάξε τη δική σου πρόταση' }), panel, el('p', { textContent: 'Δοκίμασε όσες θέλεις:' }), list);
  },

  message(s) {
    const box = el('textarea', { value: s.starter, lang: 'en', spellcheck: false });
    box.setAttribute('aria-label', 'Το μήνυμά σου στα αγγλικά');
    const add = word => { box.value = `${box.value.trimEnd()} ${word} `.trimStart(); };
    const send = async () => {
      const text = box.value.trim();
      try {
        if (navigator.share) {
          await navigator.share({ text });
          tell('good', 'Έτοιμο!');
        } else {
          await navigator.clipboard.writeText(text);
          tell('good', 'Το μήνυμα αντιγράφηκε', 'Άνοιξε τα μηνύματά σου και κάνε επικόλληση.');
        }
      } catch (error) {
        if (error.name !== 'AbortError') tell('wrong', 'Το μήνυμα δεν στάλθηκε', 'Μπορείς να το αντιγράψεις από το πλαίσιο.');
      }
    };
    main.append(el('h1', { textContent: 'Στείλε ένα μήνυμα' }), el('p', { textContent: `${s.text} Γράψε στα αγγλικά. Δεν πειράζει αν κάνεις λάθη!` }), box,
      el('div', { className: 'tiles' }, ...s.help.map(w => el('button', { className: 'tile', lang: 'en', textContent: w, onclick: () => add(w) }))),
      el('div', { className: 'sounds' }, soft('✉️ Στείλε το μήνυμα', send)));
    setNext('Συνέχισε', forward);
  },

  done(s) {
    main.append(el('div', { className: 'center' }, mascot('happy', 'large', 'party'), el('h1', { className: 'pixel', textContent: s.title }), el('p', { textContent: s.text })), ...s.phrases.map(phrase));
    setNext('Τέλος', forward);
  },
};
