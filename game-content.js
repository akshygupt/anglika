import { orderQuestion, shuffle } from './lesson.js';
import { GROUPS, MISTAKES, PACK, TALKS, TIMES, TRIPS } from './more-games.js';

// days: the Streak that opens an Earned Game. Games without it are Starter Games.
export const GAMES = [
  { id: 'memory', title: 'Κάρτες μνήμης', image: 'cards', text: 'Βρες τα ζευγάρια' },
  { id: 'matching', title: 'Ταίριαξε', image: 'puzzle', text: 'Αγγλικά με ελληνικά' },
  { id: 'roots', title: 'Το ξέρεις ήδη!', image: 'greece', text: 'Αγγλικές λέξεις με ελληνική ρίζα' },
  { id: 'math', title: 'Μαθηματικές φούσκες', image: 'bubbles', text: 'Αριθμοί στα αγγλικά' },
  { id: 'emotions', title: 'Συναισθήματα', image: 'theatre', text: 'Θετικά ή αρνητικά;' },
  { id: 'talk', title: 'Διάλογος', image: 'hello', text: 'Τι θα απαντούσες;' },
  { id: 'odd', title: 'Το παράξενο της παρέας', image: 'which', text: 'Ποια λέξη δεν ταιριάζει;' },
  { id: 'sentences', title: 'Φτιάξε προτάσεις', image: 'bricks', text: 'Λέξεις στη σωστή σειρά', days: 3 },
  { id: 'clock', title: 'Τι ώρα είναι;', image: 'clock', text: 'Άκουσε και βάλε την ώρα', days: 6 },
  { id: 'sounds', title: 'Ship ή sheep;', image: 'sheep', text: 'Ήχοι που μοιάζουν', days: 10 },
  { id: 'hidden', title: 'Κρυμμένη λέξη', image: 'search', text: 'Βρες τη γράμμα γράμμα', days: 15 },
  { id: 'guess', title: 'Μάντεψε τι είναι', image: 'why', text: 'Βρες το από τα στοιχεία', days: 20 },
  { id: 'packing', title: 'Φτιάξε τη βαλίτσα', image: 'suitcase', text: 'Άκουσε τι θα πάρεις μαζί', days: 30 },
  { id: 'list', title: 'Λίστα για ψώνια', image: 'basket', text: 'Άκουσε και θυμήσου', days: 40 },
  { id: 'mistake', title: 'Βρες το λάθος', image: 'detective', text: 'Μία λέξη είναι λάθος', days: 50 },
  { id: 'pay', title: 'Πλήρωσε', image: 'money', text: 'Δώσε το σωστό ποσό', days: 60 },
  { id: 'friends', title: 'Ψεύτικοι φίλοι', image: 'masks', text: 'Λέξεις που ξεγελούν', days: 100 },
];

const NUMBERS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const SUMS = [[7, 5], [2, 3], [4, 4], [10, 6], [9, 2], [8, 7], [11, 3], [12, 8], [6, 1], [13, 4], [5, 9], [10, 10]];
const DIFFERENCES = [[9, 4], [10, 3], [12, 6], [15, 5], [20, 8], [18, 7], [14, 2], [11, 9], [16, 3], [8, 8], [13, 6], [19, 10]];

const ROOTS = [['telephone', 'τηλέφωνο'], ['photograph', 'φωτογραφία'], ['problem', 'πρόβλημα'], ['history', 'ιστορία'], ['museum', 'μουσείο'], ['planet', 'πλανήτης'], ['energy', 'ενέργεια'], ['school', 'σχολείο'], ['system', 'σύστημα'], ['idea', 'ιδέα'], ['democracy', 'δημοκρατία'], ['climate', 'κλίμα'], ['rhythm', 'ρυθμός'], ['crisis', 'κρίση']];

const FEELINGS = [['happy', 'χαρούμενος', 1], ['proud', 'περήφανος', 1], ['calm', 'ήρεμος', 1], ['excited', 'ενθουσιασμένος', 1], ['grateful', 'ευγνώμων', 1], ['relaxed', 'χαλαρός', 1], ['angry', 'θυμωμένος', 0], ['worried', 'ανήσυχος', 0], ['tired', 'κουρασμένος', 0], ['lonely', 'μόνος, με την έννοια της μοναξιάς', 0], ['bored', 'βαριεστημένος', 0], ['afraid', 'φοβισμένος', 0]];
const SCALES = [
  { words: ['terrible', 'bad', 'good', 'great'], rule: 'Το «terrible» σημαίνει «φρικτό», το «bad» «κακό», το «good» «καλό» και το «great» «υπέροχο».' },
  { words: ['hate', "don't like", 'like', 'love'], rule: 'Το «hate» σημαίνει «μισώ», το «don\'t like» «δεν μου αρέσει», το «like» «μου αρέσει» και το «love» «λατρεύω».' },
];

const I_SHORT = 'Το «ship» έχει σύντομο «ι». Το «sheep» έχει μακρύ «ιι», σαν να τραβάς τον ήχο.';
const A_WIDE = (wide, short) => `Στο «${wide}» ανοίγουμε πολύ το στόμα, με ήχο ανάμεσα στο «α» και το «ε». Στο «${short}» το «α» είναι σύντομο και κλειστό.`;
const PEN = 'Στο «pen» ακούμε ένα απλό «ε». Στο «pan» ανοίγουμε πιο πολύ το στόμα, με ήχο ανάμεσα στο «α» και το «ε».';
const SOUNDS = [
  [['ship', 'πλοίο', 'ship'], ['sheep', 'πρόβατο', 'sheep'], I_SHORT],
  [['hat', 'καπέλο', 'hat'], ['hut', 'καλύβα', 'hut'], A_WIDE('hat', 'hut')],
  [['cap', 'καπέλο με γείσο', 'cap'], ['cup', 'φλιτζάνι', 'coffee'], A_WIDE('cap', 'cup')],
  [['cat', 'γάτα', 'cat'], ['cut', 'κόβω', 'cut'], A_WIDE('cat', 'cut')],
  [['bag', 'τσάντα', 'shopping-bag'], ['bug', 'έντομο', 'bug'], A_WIDE('bag', 'bug')],
  [['pen', 'στυλό', 'pen'], ['pan', 'τηγάνι', 'pan'], PEN],
];

const RIDDLES = [
  ['apple', ['banana', 'egg', 'milk'], ['I see something red or green.', 'Βλέπω κάτι κόκκινο ή πράσινο.'], ['It is a fruit.', 'Είναι φρούτο.'], ['It grows on a tree.', 'Μεγαλώνει σε δέντρο.']],
  ['tree', ['car', 'sun', 'bed'], ['I see something green.', 'Βλέπω κάτι πράσινο.'], ['It is in the park.', 'Είναι στο πάρκο.'], ['Birds live in it.', 'Μέσα του ζουν πουλιά.']],
  ['elephant', ['cat', 'rabbit', 'horse'], ['I see something grey.', 'Βλέπω κάτι γκρι.'], ['It is an animal.', 'Είναι ζώο.'], ['It has very big ears.', 'Έχει πολύ μεγάλα αυτιά.']],
  ['sun', ['cheese', 'fish', 'key'], ['I see something yellow.', 'Βλέπω κάτι κίτρινο.'], ['It is very hot.', 'Είναι πολύ ζεστό.'], ['It is in the sky.', 'Είναι στον ουρανό.']],
  ['milk', ['coffee', 'wine', 'honey'], ['I see something white.', 'Βλέπω κάτι λευκό.'], ['You can drink it.', 'Μπορείς να το πιεις.'], ['The cow gives it to us.', 'Μας το δίνει η αγελάδα.']],
  ['suitcase', ['phone', 'house', 'flowers'], ['I see something heavy.', 'Βλέπω κάτι βαρύ.'], ['You take it on holiday.', 'Το παίρνεις στις διακοπές.'], ['Your clothes are in it.', 'Μέσα του είναι τα ρούχα σου.']],
  ['glasses', ['shoes', 'gloves', 'hat'], ['I see something small.', 'Βλέπω κάτι μικρό.'], ['You can wear them.', 'Μπορείς να τα φορέσεις.'], ['They help you to read.', 'Σε βοηθούν να διαβάζεις.']],
  ['bus', ['bicycle', 'plane', 'ship'], ['I see something big.', 'Βλέπω κάτι μεγάλο.'], ['Many people are in it.', 'Μέσα του είναι πολλοί άνθρωποι.'], ['It stops at the bus stop.', 'Σταματάει στη στάση.']],
];

const GROCERIES = ['apple', 'orange', 'banana', 'tomato', 'potato', 'egg', 'cheese', 'milk', 'rice', 'honey', 'bread', 'water'];

const BILLS = [[200, 'two euros'], [700, 'seven euros'], [350, 'three euros fifty'], [1100, 'eleven euros'], [1250, 'twelve euros fifty'], [1620, 'sixteen euros twenty'], [870, 'eight euros seventy'], [1550, 'fifteen euros fifty']];
// Written the Greek way: 12,50 €.
export const money = cents => `${(cents % 100 ? (cents / 100).toFixed(2) : String(cents / 100)).replace('.', ',')} €`;

// English word, what it really means, what it only looks like, and how to say that in English.
const FALSE_FRIENDS = [
  ['sympathetic', 'που δείχνει κατανόηση', 'συμπαθητικός', 'nice'],
  ['pathetic', 'αξιολύπητος', 'παθητικός', 'passive'],
  ['empathy', 'ενσυναίσθηση', 'εμπάθεια', 'hostility'],
  ['agenda', 'θέματα μιας συνάντησης', 'ατζέντα, ημερολόγιο', 'diary'],
  ['idiotic', 'ανόητος', 'ιδιωτικός', 'private'],
  ['trapeze', 'κούνια ακροβάτη', 'τράπεζα', 'bank'],
  ['apology', 'συγγνώμη', 'απολογία στο δικαστήριο', 'defence'],
  ['fabric', 'ύφασμα', 'φάμπρικα, εργοστάσιο', 'factory'],
  ['gym', 'γυμναστήριο', 'γυμνάσιο', 'secondary school'],
  ['ethnic', 'εθνοτικός', 'εθνικός', 'national'],
];

const pick = (list, n, all) => (all ? list : shuffle(list).slice(0, n));

function mathQuestion([a, b], sign) {
  const result = sign === '+' ? a + b : a - b;
  const why = `Το «${NUMBERS[a]}» είναι ${a}, το «${sign === '+' ? 'plus' : 'minus'}» σημαίνει «${sign === '+' ? 'συν' : 'πλην'}» και το «${NUMBERS[b]}» είναι ${b}. Άρα ${a} ${sign === '+' ? '+' : '−'} ${b} = ${result}.`;
  const prompt = `${NUMBERS[a]} ${sign === '+' ? 'plus' : 'minus'} ${NUMBERS[b]}`;
  return { type: 'choose', look: 'bubbles', question: 'Πόσο κάνει;', prompt, audio: prompt, say: '', options: [
    { text: String(result), correct: true }, { text: String(result + 1), why }, { text: String(result ? result - 1 : 2), why },
  ] };
}

// The steps of one round. With all set, every possible question, so it can be checked and recorded.
export function gameSteps(id, topics, all = false) {
  const words = [...new Map(topics.filter(t => t.id !== 'questions').flatMap(t => t.words).map(w => [w.en, w])).values()];
  // Word games use the Learner's own Level, which comes first in topics.
  const near = all ? topics : topics.filter(t => t.level === topics[0].level);
  const word = en => words.find(w => w.en === en);
  switch (id) {
    case 'memory': {
      // One card per picture: some words share one, such as bill and receipt.
      const distinct = [...new Map(shuffle(topics.filter(t => t.level < 'B' && t.id !== 'questions').flatMap(t => t.words)).map(w => [w.image, w])).values()].filter(w => !['mother', 'father', 'son', 'daughter'].includes(w.en));
      return [{ type: 'memory', words: all ? distinct : distinct.slice(0, 6) }];
    }
    case 'matching': {
      const some = shuffle([...new Map(near.flatMap(t => t.words).map(w => [w.el, w])).values()]);
      return [0, 5].map(at => ({ type: 'matching', words: all ? words : some.slice(at, at + 5) }));
    }
    case 'roots': return pick(ROOTS, 8, all).map(([en, el]) => ({
      type: 'choose', question: 'Ποια ελληνική λέξη κρύβεται εδώ;', prompt: en, audio: en, say: '', options: [
        { text: el, correct: true },
        ...shuffle(ROOTS.filter(r => r[0] !== en)).slice(0, 2).map(r => ({ text: r[1], why: `Το «${r[1]}» στα αγγλικά είναι «${r[0]}». Διάβασε ξανά δυνατά το «${en}». Σου θυμίζει το «${el}»;` })),
      ] }));
    case 'math': return shuffle([...pick(SUMS, 5, all).map(x => mathQuestion(x, '+')), ...pick(DIFFERENCES, 3, all).map(x => mathQuestion(x, '-'))]);
    case 'sentences': {
      const sentences = near.flatMap(t => [...t.words.map(w => [w.example, w.exampleEl]), ...t.phrases.map(p => [p.en, p.el])]);
      return pick([...new Map(sentences)].map(([en, el]) => orderQuestion(en, el)).filter(Boolean), 6, all);
    }
    case 'emotions': return [
      ...pick(FEELINGS, 6, all).map(([en, el, good]) => {
        const why = `Το «${en}» σημαίνει «${el}», δηλαδή ένα ${good ? 'ευχάριστο' : 'δυσάρεστο'} συναίσθημα.`;
        const options = [{ text: '😊 Θετικό' }, { text: '😟 Αρνητικό' }];
        options[good ? 0 : 1].correct = true;
        options[good ? 1 : 0].why = why;
        return { type: 'choose', question: 'Θετικό ή αρνητικό;', prompt: en, audio: en, say: '', options };
      }),
      ...SCALES.map(s => ({ type: 'order', question: 'Από το πιο αρνητικό στο πιο θετικό', hint: 'Ξεκίνα με το χειρότερο.', say: '', ...s })),
    ];
    case 'sounds': return pick(SOUNDS.flatMap(([a, b, why]) => [[a, b, why], [b, a, why]]), 8, all).map(([right, wrong, why]) => ({
      type: 'choose', question: 'Ποια λέξη ακούς;', audio: right[0], options: [
        { image: right[2], label: `${right[0]} (${right[1]})`, correct: true },
        { image: wrong[2], label: `${wrong[0]} (${wrong[1]})`, why: `Άκουσες «${right[0]}». ${why}` },
      ] }));
    case 'guess': return pick(RIDDLES, 5, all).map(([answer, others, ...clues]) => ({
      type: 'choose', question: 'Τι είναι;', clues: clues.map(c => c[0]), options: [
        { image: word(answer).image, label: word(answer).el, correct: true },
        ...others.map(word).map(o => ({ image: o.image, label: o.el, why: `Δεν είναι αυτό. Τα στοιχεία λένε: ${clues.map(c => c[1]).join(' ')}` })),
      ] }));
    case 'list': return [2, 3, 3, 4, 5].map(n => {
      const shelf = shuffle(GROCERIES).map(word).slice(0, 9);
      return { type: 'shelf', items: all ? GROCERIES.map(word) : shuffle(shelf).slice(0, n), shelf };
    });
    case 'talk': {
      // One scene a round, at the Learner's own Level or an easier one.
      const scenes = TALKS.filter(t => all || t.level <= topics[0].level);
      return pick(scenes, 1, all).flatMap(({ place, turns }) => turns.map(([prompt, hint, right, ...wrong], i) => ({
        type: 'choose', question: `${place}: τι απαντάς;`, prompt, hint, audio: prompt, before: i ? [turns[i - 1][0], turns[i - 1][2]] : null,
        tip: 'Φαντάσου ότι είσαι εκεί. Τι θα ήθελες να πεις;',
        options: [{ text: right, correct: true }, ...wrong.map(([text, why]) => ({ text, why }))],
      })));
    }
    case 'odd': {
      const question = ([name, own], odd) => ({ type: 'choose', question: 'Ποια λέξη δεν ταιριάζει με τις άλλες;', tip: 'Τρεις από αυτές ανήκουν στην ίδια παρέα. Ποια παρέα είναι;', options: [
        { text: odd[0], correct: true, note: `${odd[0]} = ${odd[1]}. Οι άλλες είναι ${name}.` },
        ...shuffle(own).slice(0, 3).map(([en, el]) => ({ text: en, why: `Το «${en}» σημαίνει «${el}». Τρεις λέξεις είναι ${name}. Βρες αυτή που δεν είναι.` })),
      ] });
      // With all set, every word takes its turn as the odd one.
      if (all) return GROUPS.flatMap((g, i) => GROUPS[(i + 1) % GROUPS.length][1].map(odd => question(g, odd)));
      return pick(GROUPS, 8).map(g => question(g, shuffle(GROUPS.filter(other => other !== g).flatMap(other => other[1]))[0]));
    }
    case 'clock': return pick(TIMES, 6, all).map(([hour, minutes, text, el]) => ({ type: 'clock', hour, minutes, text, el, audio: `It's ${text}.` }));
    case 'hidden': {
      const some = near.filter(t => t.id !== 'questions').flatMap(t => t.words).filter(w => /^[a-z]{3,9}$/.test(w.en));
      return pick([...new Map(some.map(w => [w.en, w])).values()], 5, all).map(word => ({ type: 'hidden', word }));
    }
    case 'packing': return pick(TRIPS, 5, all).map(([need, trap, audio, el]) => {
      const rest = shuffle(PACK.filter(en => !need.includes(en) && !trap.includes(en)));
      return { type: 'shelf', title: `Άκουσε και βάλε ${need.length} πράγματα στη βαλίτσα`, audio, why: `Άκουσες: «${el}»`, items: need.map(word), shelf: shuffle([...need, ...trap, ...rest].slice(0, 9)).map(word) };
    });
    case 'mistake': return pick(MISTAKES.filter(m => all || m[0] === topics[0].level), 6, all).map(([, text, wrong, right, el, why, full]) => ({
      type: 'mistake', words: text.split(' '), wrong, right, el, why, say: full || text.split(' ').map(w => (w === wrong ? right : w)).join(' '),
    }));
    case 'pay': return pick(BILLS, 5, all).map(([cents, text]) => ({ type: 'pay', cents, text, audio: `That's ${text}.` }));
    case 'friends': return pick(FALSE_FRIENDS, 8, all).map(([en, right, looks, real]) => ({
      type: 'choose', question: 'Τι σημαίνει στ’ αλήθεια;', prompt: en, audio: en, say: '', options: [
        { text: right, correct: true },
        { text: looks, why: `Μοιάζει, αλλά ξεγελάει! Το «${en}» σημαίνει «${right}». Για «${looks}» λέμε «${real}».` },
      ] }));
  }
}
