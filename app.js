import { showFlashcards } from './flashcards.js';
import { currentState, openGame, preview, showGames } from './games.js';
import { watch } from './idle.js';
import { lessonOf, ruleSteps } from './lesson.js';
import { LEVELS, levelTest, openLevels, PASS } from './levels.js';
import { costumeFor, costumes } from './mascot.js';
import { playfulHello } from './playful.js';
import { showPlacement } from './placement.js';
import { isoDay, markActive, progress, save, today } from './progress.js';
import { runSteps } from './steps.js';
import { $, clear, dress, el, image, main, mascot, play, playAll, setBack, setNext, setSpeed, soft, tell } from './ui.js';

const read = async name => {
  const response = await fetch(`${name}.json`);
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  return response.json();
};
const [topics, stories, grammar] = await Promise.all([
  read('topics/index').then(ids => Promise.all([read('tricks'), ...ids.map(id => read(`topics/${id}`))]))
    .then(([tricks, ...all]) => all.map(t => ({ ...t, words: t.words.map(w => ({ ...w, trick: tricks[w.en] })) }))),
  read('stories'),
  read('grammar'),
]).catch(error => { $('failed').hidden = false; throw error; });

const visit = path => location.assign(`#/${path}`);
const wordCount = n => (n === 1 ? '1 λέξη' : `${n} λέξεις`);
const learnedToday = () => Object.values(progress.learned).filter(day => day === today()).length;
const learnedIn = t => t.words.filter(w => progress.learned[`${t.id}/${w.en}`]).length;

function showWelcome() {
  main.append(el('div', { className: 'center welcome' }, mascot('happy', 'large', 'party'), el('h1', { className: 'pixel big', textContent: 'Γεια σου!' }),
    el('p', { textContent: progress.goal ? 'Χαίρομαι που σε ξαναβλέπω! Πάμε για λίγα αγγλικά;' : 'Είμαι το μυαλό της παρέας! Θα μάθουμε αγγλικά μαζί, λίγο κάθε μέρα.' })));
  setNext(progress.goal ? 'Πάμε!' : 'Ξεκίνα', () => visit(progress.goal ? '' : 'level'));
}

function showGoal() {
  if (progress.goal) setBack(() => history.back());
  main.append(el('h1', { textContent: 'Πόσες λέξεις θέλεις να μαθαίνεις την ημέρα;' }),
    el('p', { className: 'greek', textContent: 'Μπορείς να το αλλάξεις όποτε θέλεις.' }),
    el('div', { className: 'options' }, ...[[3, 'Χαλαρά'], [5, 'Κάθε μέρα λίγο'], [10, 'Με όρεξη']].map(([n, label]) => el('button', {
      className: `option goal ${progress.goal === n ? 'good' : ''}`,
      onclick: () => { progress.goal = n; save(); visit(''); },
    }, el('strong', { textContent: wordCount(n) }), label))));
}

function todayPanel() {
  const now = learnedToday();
  const fill = el('div', { className: 'fill' });
  fill.style.width = `${Math.min(now / progress.goal, 1) * 100}%`;
  return el('div', { className: 'panel today' },
    el('p', {}, el('strong', { textContent: `Σήμερα: ${now} από ${wordCount(progress.goal)}` }), now >= progress.goal ? ' ✓' : ''),
    el('div', { className: 'bar' }, fill), el('a', { href: '#/goal', textContent: 'Άλλαξε τον στόχο' }));
}

function showHome() {
  const section = (path, name, title, text) => el('a', { className: 'section', href: `#/${path}` }, image(name), el('span', {}, title, el('span', { className: 'count', textContent: text })));
  // A different costume every day.
  const daily = costumes[1 + new Date().getDate() % (costumes.length - 1)];
  main.append(playfulHello(el('h1', { className: 'pixel', textContent: 'Τι θα κάνουμε σήμερα;' }), daily),
    section('learn', 'learn', 'Μάθε', 'Νέες λέξεις και φράσεις'),
    section('flashcards', 'cards', 'Κάρτες', 'Θυμήσου τις λέξεις σου'),
    section('stories', 'books', 'Ιστορίες', 'Διάβασε και άκουσε'),
    section('games', 'games', 'Παιχνίδια', 'Παίξε στα αγγλικά'),
    el('p', { className: 'credit', textContent: 'Εικόνες: OpenMoji (CC BY-SA 4.0). Μερικές τις σχεδιάσαμε εμείς.' }));
}

const isOpen = level => preview || openLevels(progress).includes(level);
const topicsAt = level => topics.filter(t => t.level === level);
const doneAt = level => topicsAt(level).filter(t => progress.done[t.id]).length;
// Everything the Learner can use, with the chosen Level first.
const openTopics = () => [...topicsAt(progress.at), ...topics.filter(t => t.level !== progress.at && isOpen(t.level))];

function showLearn() {
  const at = progress.at, left = topicsAt(at).length - doneAt(at), next = LEVELS[LEVELS.indexOf(at) + 1];
  const note = text => el('div', { className: 'panel' }, text);
  main.append(
    el('div', { className: 'levels' }, ...LEVELS.map(level => {
      const button = el('button', { className: `level ${level === at ? 'here' : ''}`, textContent: isOpen(level) ? level : `🔒 ${level}` });
      button.setAttribute('aria-pressed', level === at);
      button.onclick = () => {
        if (isOpen(level)) { progress.at = level; save(); return route(); }
        const before = LEVELS[LEVELS.indexOf(level) - 1];
        tell('hint', `Το ${level} είναι κλειδωμένο`, `Ανοίγει όταν περάσεις το τεστ ${before}. Αν ξέρεις ήδη αρκετά, πάτα «Πρόγραμμα» και μετά «Έλεγξε το επίπεδό σου».`);
      };
      return button;
    })), todayPanel());
  if (isOpen(next) && left && !progress.passed[at]) main.append(note(`Το ${at} το προσπέρασες, αλλά μένει ανοιχτό για επανάληψη.`));
  main.append(el('h1', { textContent: 'Τι θέλεις να μάθεις;' }),
    el('a', { className: 'section', href: `#/grammar/${at}` }, image('grammar'), el('span', {}, `Γραμματική ${at}`, el('span', { className: 'count', textContent: `${rulesDone(at)} από ${rulesAt(at).length} κανόνες` }))),
    el('div', { className: 'topics' }, ...topicsAt(at).map(t => el('a', { className: 'topic', href: `#/learn/${t.id}` }, image(t.image), t.title,
      el('span', { className: 'count', textContent: progress.done[t.id] ? '✓ Τέλειο' : `${learnedIn(t)} από ${t.words.length} λέξεις` })))));
  const text = progress.passed[at] ? '✓ Το πέρασες!' : left && !preview ? `Ανοίγει όταν τελειώσεις ${left === 1 ? 'άλλη 1 κατηγορία' : `άλλες ${left} κατηγορίες`}` : 'Δείξε τι έμαθες!';
  const inside = [image('learn'), el('span', {}, `${left && !preview && !progress.passed[at] ? '🔒 ' : ''}Τεστ ${at}`, el('span', { className: 'count', textContent: text }))];
  main.append(left && !preview && !progress.passed[at] ? el('div', { className: 'section test locked' }, ...inside) : el('a', { className: 'section test', href: `#/test/${at}` }, ...inside));
}

const rulesAt = level => grammar.filter(r => r.level === level);
const rulesDone = level => rulesAt(level).filter(r => progress.rules[r.id]).length;

function showGrammar(level) {
  setBack(() => visit('learn'));
  main.append(el('h1', { className: 'pixel', textContent: `Γραμματική ${level}` }), el('p', { className: 'greek', textContent: 'Κάθε κανόνας έχει εξήγηση, παραδείγματα, ένα κόλπο και λίγη εξάσκηση.' }),
    ...rulesAt(level).map(r => el('a', { className: 'section rule', href: `#/grammar/${level}/${r.id}` }, el('span', {}, r.title, el('span', { className: 'count', textContent: progress.rules[r.id] ? '✓ Το έμαθες' : 'Νέος κανόνας' })))));
}

function openRule(rule) {
  dress('teacher');
  const list = () => visit(`grammar/${rule.level}`);
  runSteps(ruleSteps(rule), { exit: list, finish: () => { progress.rules[rule.id] = true; markActive(); list(); } });
}

function openTest(level) {
  const questions = levelTest(topicsAt(level)), repeat = new Set(), next = LEVELS[LEVELS.indexOf(level) + 1];
  dress('teacher');
  runSteps(questions, { oneWay: true, exit: () => visit('learn'), missed: s => repeat.add(s.from), finish: score => {
    const passed = score / questions.length >= PASS;
    if (passed) { progress.passed[level] = true; if (next) progress.at = next; save(); }
    clear();
    setBack(() => visit('learn'));
    main.append(el('div', { className: 'center' }, mascot(passed ? 'happy' : 'think', 'large', passed ? 'crown' : 'teacher'),
      el('h1', { className: 'pixel', textContent: passed ? `Πέρασες το ${level}!` : 'Λίγο ακόμα!' }),
      el('p', { textContent: `Σωστά με την πρώτη: ${score} από ${questions.length}. ${passed ? (next ? `Άνοιξε το επίπεδο ${next}!` : 'Τελείωσες όλα τα επίπεδα. Είμαι πολύ περήφανος για σένα!') : `Χρειάζονται ${Math.ceil(PASS * questions.length)}. Κάνε μια επανάληψη εδώ:`}` })));
    if (!passed) main.append(el('div', { className: 'topics' }, ...topics.filter(t => repeat.has(t.id)).map(t => el('a', { className: 'topic', href: `#/learn/${t.id}` }, image(t.image), t.title))));
    setNext(passed ? 'Συνέχισε' : 'Δοκίμασε ξανά', () => (passed ? visit('learn') : openTest(level)));
  } });
}

function openLesson(topic) {
  const steps = lessonOf(topic);
  dress(costumeFor(topic.id));
  const moved = step => { progress.step[topic.id] = step; save(); };
  runSteps(steps, {
    start: Math.min(progress.step[topic.id] || 0, steps.length - 1),
    exit: () => visit('learn'),
    moved,
    learned: word => { progress.learned[`${topic.id}/${word}`] ??= today(); save(); },
    pause: (next, to) => {
      const mark = `${today()}:${progress.goal}`;
      if (learnedToday() < progress.goal || progress.praised === mark) return false;
      progress.praised = mark;
      moved(to);
      clear();
      setBack(next);
      main.append(el('div', { className: 'center' }, mascot('happy', 'large', 'crown'), el('h1', { className: 'pixel', textContent: 'Έπιασες τον στόχο σου!' }),
        el('p', { textContent: `Σήμερα έμαθες ${wordCount(learnedToday())}. Μπορείς να σταματήσεις εδώ ή να συνεχίσεις.` }),
        soft('Φτάνει για σήμερα', () => visit(''))));
      setNext('Θέλω κι άλλο', next);
      return true;
    },
    finish: () => { progress.done[topic.id] = true; moved(0); visit('learn'); },
  });
}

function showStories() {
  main.append(el('h1', { className: 'pixel', textContent: 'Ιστορίες' }), ...stories.filter(s => isOpen(s.level)).sort((a, b) => (b.level === progress.at) - (a.level === progress.at)).map(s => el('a', { className: 'section', href: `#/stories/${s.id}` }, image(s.images[0]),
    el('span', {}, s.title, el('span', { className: 'count', textContent: progress.stories[s.id] ? `${s.level} ✓ Τη διάβασες` : `${s.level}, ${s.sentences.length} προτάσεις` })))));
}

const SLOW = 0.7;

// A sentence whose words can each be tapped. Its own button reads all of it and shows the Greek.
function storySentence(s, rate, choose) {
  const note = el('p', { className: 'meaning', hidden: true }), greek = el('p', { className: 'greek', textContent: s.el, hidden: true });
  const text = el('p', { className: 'words', lang: 'en' });
  let at = 0;
  for (const [en, meaning] of s.words) {
    const from = s.en.indexOf(en, at);
    const word = el('button', { className: 'tap', textContent: en });
    word.onclick = () => {
      choose(word, note);
      note.replaceChildren(el('strong', { lang: 'en', textContent: en }), ` = ${meaning}`);
      play(en, rate());
    };
    text.append(s.en.slice(at, from), word);
    at = from + en.length;
  }
  text.append(s.en.slice(at));
  const whole = soft('🔊 Όλη η πρόταση', () => { greek.hidden = false; play(s.en, rate()); });
  note.setAttribute('aria-live', 'polite');
  return el('div', { className: 'sentence' }, text, note, greek, whole);
}

function openStory(story) {
  dress(costumeFor(story.id));
  setBack(() => visit('stories'));
  const rate = () => (progress.slow ? SLOW : 1);
  let chosen, shown;
  const choose = (word, note) => {
    chosen?.classList.remove('chosen');
    if (shown) shown.hidden = true;
    chosen = word;
    shown = note;
    word.classList.add('chosen');
    note.hidden = false;
  };
  const speeds = [['Κανονικά', false], ['🐢 Αργά', true]].map(([label, slow]) => el('button', { className: 'level', textContent: label, onclick: () => { progress.slow = slow; save(); setSpeed(rate()); mark(); } }));
  const mark = () => speeds.forEach((b, i) => { const on = Boolean(i) === Boolean(progress.slow); b.classList.toggle('here', on); b.setAttribute('aria-pressed', on); });
  mark();
  main.append(el('h1', { textContent: story.title }), el('div', { className: 'scene' }, ...story.images.map(image)),
    el('div', { className: 'speeds' }, el('span', { textContent: 'Ανάγνωση:' }), ...speeds),
    el('div', { className: 'sounds' }, soft('🔊 Άκουσε όλη την ιστορία', () => playAll(story.sentences.map(s => s.en), rate()))),
    el('p', { className: 'greek', textContent: 'Πάτησε μια λέξη για να την ακούσεις και να δεις τι σημαίνει.' }),
    ...story.sentences.map(s => storySentence(s, rate, choose)));
  setNext('Πάμε στις ερωτήσεις', () => runSteps(story.questions, {
    exit: () => route(),
    finish: () => { progress.stories[story.id] = true; markActive(); visit('stories'); },
  }));
}

const MONTHS = ['Ιανουάριος', 'Φεβρουάριος', 'Μάρτιος', 'Απρίλιος', 'Μάιος', 'Ιούνιος', 'Ιούλιος', 'Αύγουστος', 'Σεπτέμβριος', 'Οκτώβριος', 'Νοέμβριος', 'Δεκέμβριος'];

function showCalendar(offset = 0) {
  const { streak } = currentState();
  const now = new Date(), first = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const move = by => { clear(); frame(); showCalendar(offset + by); };
  const later = soft('→', () => move(1));
  later.disabled = offset >= 0;
  later.setAttribute('aria-label', 'Επόμενος μήνας');
  const earlier = soft('←', () => move(-1));
  earlier.setAttribute('aria-label', 'Προηγούμενος μήνας');
  const days = Array.from({ length }, (_, i) => {
    const iso = isoDay(new Date(first.getFullYear(), first.getMonth(), i + 1)), studied = progress.days.includes(iso);
    const cell = el('span', { className: `day ${studied ? 'studied' : ''} ${iso === today() ? 'now' : ''}`, textContent: i + 1 });
    if (studied) cell.append(el('span', { className: 'sr', textContent: ' διάβασες' }));
    return cell;
  });
  days[0].style.gridColumnStart = (first.getDay() + 6) % 7 + 1;
  main.append(el('h1', { className: 'pixel', textContent: 'Το πρόγραμμά μου' }),
    el('p', { textContent: streak ? `🔥 Μέρες στη σειρά: ${streak}` : 'Κάνε κάτι μικρό σήμερα για να ξεκινήσεις τη σειρά σου.' }), todayPanel(),
    el('div', { className: 'month' }, earlier, el('strong', { textContent: `${MONTHS[first.getMonth()]} ${first.getFullYear()}` }), later),
    el('div', { className: 'calendar' }, ...['Δε', 'Τρ', 'Τε', 'Πε', 'Πα', 'Σα', 'Κυ'].map(d => el('span', { className: 'count', textContent: d })), ...days),
    el('div', { className: 'sounds' }, soft('Έλεγξε το επίπεδό σου', () => visit('level'))));
}

// The back arrow and the bottom bar shared by the menu pages.
function frame(home = false) {
  if (!home) setBack(() => visit(''));
  $('level').textContent = `${progress.at}: ${Math.round(doneAt(progress.at) / topicsAt(progress.at).length * 100)}%`;
  $('streak').textContent = `🔥 ${currentState().streak}`;
  $('nav').hidden = false;
}

function route() {
  const [page, id, part] = location.hash.replace(/^#\/?/, '').split('/');
  clear();
  if (page === 'goal') return showGoal();
  if (page === 'level') return showPlacement(() => visit(progress.goal ? '' : 'goal'));
  // Opening the site has no hash yet, so it always starts with the greeting; #/ is the home menu.
  if (!progress.goal || !location.hash) return showWelcome();
  const topic = page === 'learn' && topics.find(t => t.id === id && isOpen(t.level));
  if (topic) return openLesson(topic);
  const story = page === 'stories' && stories.find(s => s.id === id && isOpen(s.level));
  if (page === 'test' && isOpen(id) && topicsAt(id).length && (preview || progress.passed[id] || doneAt(id) === topicsAt(id).length)) return openTest(id);
  if (story) return openStory(story);
  if (page === 'grammar' && isOpen(id)) {
    const rule = rulesAt(id).find(r => r.id === part);
    return rule ? openRule(rule) : showGrammar(id);
  }
  if (page === 'games' && id && openGame(id, openTopics())) return;
  if (page === 'flashcards') return showFlashcards(openTopics());
  const pages = { learn: showLearn, stories: showStories, games: showGames, calendar: () => showCalendar() };
  frame(!pages[page]);
  (pages[page] || showHome)();
}

addEventListener('hashchange', route);
route();
watch();
