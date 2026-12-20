import { trick } from './idle.js';
import { audioName, shuffle } from './lesson.js';
import { costumes, mascotSvg } from './mascot.js';

export const $ = id => document.getElementById(id);
export const main = $('main');
const next = $('next'), back = $('back'), feedback = $('feedback');
const player = new Audio();
let queue = [], speed = 1;

export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  const { lang, ...rest } = props;
  Object.assign(node, rest);
  if (lang) node.lang = lang;
  node.append(...children);
  return node;
}

function start(text) {
  player.src = `audio/${audioName(text)}.m4a`;
  player.defaultPlaybackRate = speed;
  player.playbackRate = speed;
  // A browser may refuse sound before the first tap; the buttons still work.
  player.play().catch(() => {});
}
player.onended = () => { if (queue.length) start(queue.shift()); };

export function play(text, rate = 1) { queue = []; speed = rate; start(text); }
export function playAll(texts, rate = 1) { queue = texts.slice(1); speed = rate; start(texts[0]); }
// Changes the speed of whatever is playing now.
export function setSpeed(rate) { speed = rate; player.defaultPlaybackRate = rate; player.playbackRate = rate; }
export function stop() { queue = []; player.pause(); }

export const langOf = text => (/[Α-Ωα-ωάέήίόύώ]/.test(text) ? 'el' : 'en');
export const image = name => el('img', { src: `images/${name}.svg`, alt: '' });
export const picture = name => Object.assign(image(name), { className: 'picture' });
export const soft = (textContent, onclick) => el('button', { className: 'sound', textContent, onclick });
export const sounds = text => el('div', { className: 'sounds' }, soft('🔊 Άκουσε', () => play(text)), soft('Πιο αργά', () => play(text, 0.7)));
export const phrase = text => el('button', { className: 'phrase', lang: 'en', textContent: text, onclick: () => play(text) });

export function setNext(label, action) {
  next.hidden = !label;
  next.textContent = label || '';
  next.onclick = action || null;
}

export function setBack(action) {
  back.hidden = !action;
  back.onclick = action || null;
}

export function setBar(percent) {
  $('bar').hidden = percent === null;
  $('fill').style.width = `${percent || 0}%`;
  $('bar').setAttribute('aria-valuenow', Math.round(percent || 0));
}

let costume = 'teacher';
export const dress = name => { costume = name; };
export const mascot = (mood, size = '', wear = costume) => el('span', { className: `mascot ${mood} ${size}`, innerHTML: mascotSvg(mood, wear), look: { mood, size, wear } });

const MOOD = { good: 'happy', wrong: 'think', hint: 'wow' };

// Everything the app says about an answer comes from the mascot.
export function tell(kind, title, text = '', wear = costume) {
  feedback.className = `feedback ${kind}`;
  feedback.replaceChildren(mascot(MOOD[kind], '', wear), el('strong', { className: text ? '' : 'only', textContent: title }), text);
}

// A way to remember a word or a rule, said by the mascot.
export const trickOf = text => el('div', { className: 'trick' }, mascot('wink'), el('p', {}, el('strong', { textContent: 'Κόλπο: ' }), text));

const LINES = [
  'Είμαι όλος μυαλό. Κυριολεκτικά!',
  'Δοκιμάζω καπέλα. Μου πάει αυτό;',
  'Κάθε φορά που μαθαίνεις κάτι, χορεύω λίγο.',
  'Κι εγώ κάνω λάθη. Χθες φόρεσα δύο καπέλα!',
  'Γαργαλιέμαι!',
  'Με φώναξες; Εδώ είμαι!',
  'Λίγα αγγλικά τη μέρα και θα με δεις να ψηλώνω.',
  'Ήπια έναν καφέ και τώρα σκέφτομαι πολύ γρήγορα.',
  'Αν ήμουν φαγητό, θα ήμουν κουνουπίδι.',
  'Τα πας περίφημα. Το λέω με το μυαλό μου!',
];
let waiting = [];

// A different line each time; the whole list is used before any line returns.
function nextLine() {
  if (!waiting.length) waiting = shuffle(LINES);
  return waiting.pop();
}

function askToLeave() {
  if (feedback.querySelector('.leave')) return;
  const stay = () => { if (feedback.classList.contains('hint')) clearFeedback(); else feedback.querySelector('.leave').remove(); };
  feedback.append(el('div', { className: 'leave' }, el('p', { textContent: 'Θέλεις να γυρίσεις στην αρχική σελίδα;' }),
    soft('Ναι, πάμε', () => location.assign('#/')), soft('Όχι, συνεχίζω', stay)));
}

// The mascot in the corner never interrupts. Tapped, he moves, says something and offers the way home.
export function showBuddy(hint) {
  const buddy = $('buddy');
  let tapped = false;
  buddy.hidden = false;
  buddy.replaceChildren(mascot('idle'));
  buddy.onclick = () => {
    const wear = costumes[1 + Math.floor(Math.random() * (costumes.length - 1))];
    buddy.replaceChildren(mascot('idle', '', wear));
    trick(buddy.firstChild);
    // An Explanation on screen stays there; only the question is added.
    if (!feedback.matches('.wrong, .good')) {
      if (tapped) tell('hint', 'Γεια!', nextLine(), wear); else tell('hint', 'Μια ιδέα:', hint, wear);
      tapped = true;
    }
    askToLeave();
  };
}

export function clearFeedback() {
  feedback.className = 'feedback';
  feedback.replaceChildren();
}

// An empty screen: no sound, message, button or progress bar left from the last one.
export function clear() {
  stop();
  clearFeedback();
  setNext(null);
  setBack(null);
  setBar(null);
  $('nav').hidden = true;
  $('buddy').hidden = true;
  main.replaceChildren();
  scrollTo(0, 0);
  main.focus({ preventScroll: true });
}
