// The mascot on the home screen: each tap gets a different reaction, and the third makes him vanish for a minute.
import { act, dance } from './idle.js';
import { shuffle } from './lesson.js';
import { costumes } from './mascot.js';
import { AWAY, PRESSES, SHRINK } from './reaction.js';
import { el, mascot } from './ui.js';

const READ = 4000;
const FACES = [['cross', 'Κοίτα, βλέπω τη μύτη μου! Α, δεν έχω μύτη.'], ['dizzy', 'Ουάου… γυρίζουν όλα!'], ['puff', 'Κρατάω την αναπνοή μου. Μμμμφ!'], ['wink', 'Εμείς οι δύο ξέρουμε…']];
const SAYINGS = ['Είμαι όλος μυαλό. Κυριολεκτικά!', 'Σήμερα έχω μια φαεινή ιδέα: να μάθουμε μία λέξη!', 'Αν ήμουν φαγητό, θα ήμουν κουνουπίδι.', 'How are you? Εγώ είμαι μια χαρά!', 'Ξέρεις τι κάνει ένα μυαλό στην παραλία; Κύματα σκέψης!', 'Χαίρομαι που ήρθες!'];
const CLOTHES = ['Πώς σου φαίνομαι;', 'Καινούριο ντύσιμο!', 'Μου πάει αυτό;', 'Σήμερα το φοράω έτσι.'];
const DANCES = ['Πάμε όλοι μαζί!', 'Αυτό το τραγούδι μου αρέσει!', 'Ένα, δύο, τρία, χορεύουμε!'];
const STOP = ['Σταμάτα να με ζουλάς! Μικραίνω!', 'Έι! Μη με ζουλάς άλλο, θα γίνω μπιζέλι!', 'Φτάνει το ζούληγμα! Κοίτα πώς μικραίνω!'];
const FAREWELL = ['Έχασες το μυαλό σου! Πάμε για μάθημα;', 'Φεύγω! Διάβασε λίγο και θα γυρίσω.'];
const RETURN = ['Εντάξει, γύρισα! Σου έλειψα;', 'Τα-ντα! Χωρίς μυαλό δεν γίνεται τίποτα!'];

// Goes through a whole list in a random order before anything repeats.
const bags = new Map();
function from(list) {
  if (!bags.get(list)?.length) bags.set(list, shuffle(list));
  return bags.get(list).pop();
}

const ACTIONS = [
  node => { act(node, 'happy', 'stretch', 1000); return from(SAYINGS); },
  node => {
    node.look.wear = shuffle(costumes.filter(c => c !== 'none' && c !== 'nightcap' && c !== node.look.wear))[0];
    act(node, 'wow', 'spin', 1000);
    return from(CLOTHES);
  },
  node => { const [mood, line] = from(FACES); act(node, mood, 'face', 2600); return line; },
  node => { act(node, 'knock', 'knocking', 2600); return 'Τοκ, τοκ, τοκ! Είναι κανείς εδώ;'; },
  node => { dance(node); return from(DANCES); },
];

// Kept while the Learner visits other pages, so leaving and coming back doesn't bring him back sooner.
let presses = 0, backAt = 0;

export function playfulHello(title, wear) {
  const node = mascot('idle', '', wear), bubble = el('p', { className: 'bubble-talk', hidden: true });
  const button = el('button', { className: 'poke' }, node), box = el('div', { className: 'hello' }, button, el('div', { className: 'hello-text' }, title, bubble));
  button.setAttribute('aria-label', 'Παίξε με το μυαλό');
  bubble.setAttribute('aria-live', 'polite');
  let quiet;

  function say(text, ms = READ) {
    clearTimeout(quiet);
    bubble.textContent = text;
    bubble.hidden = false;
    title.classList.add('quiet');
    quiet = setTimeout(() => { bubble.hidden = true; title.classList.remove('quiet'); }, ms);
  }
  const resize = size => { button.style.setProperty('--size', size); };

  function comeBack() {
    presses = 0;
    button.disabled = false;
    resize(1);
    act(node, 'happy', 'awake', 1300);
    say(from(RETURN));
  }
  function stayAway() {
    button.disabled = true;
    resize(0);
    setTimeout(comeBack, backAt - Date.now());
  }

  button.onclick = () => {
    if (++presses < PRESSES) return say(from(ACTIONS)(node));
    const gone = SHRINK.at(-1)[0];
    backAt = Date.now() + gone + AWAY;
    button.disabled = true;
    say(from(STOP), gone);
    for (const [after, size] of SHRINK) setTimeout(() => {
      if (!size) { say(from(FAREWELL), 6000); return stayAway(); }
      resize(size);
      act(node, 'wow', 'hiccup', 900);
    }, after);
  };
  if (Date.now() < backAt) stayAway(); else if (presses >= PRESSES) presses = 0;
  return box;
}
