// What the mascot does on his own: tricks while he waits, a yawn, and sleep until someone comes back.
import { shuffle } from './lesson.js';
import { costumes, mascotSvg } from './mascot.js';

// Each trick has a CSS animation with the same name.
export const TRICKS = {
  look: { mood: 'idle', ms: 2600 }, dance: { mood: 'happy', ms: 2400 }, hats: { mood: 'wow', ms: 2400 }, peek: { mood: 'happy', ms: 2000 },
  hiccup: { mood: 'wow', ms: 2100 }, wink: { mood: 'wink', ms: 1900 }, gum: { mood: 'gum', ms: 2700 }, spin: { mood: 'happy', ms: 1000 }, stretch: { mood: 'happy', ms: 1000 },
};

// Seconds without activity, and what happens then.
const STAGES = [[15, 'trick'], [27, 'trick'], [39, 'trick'], [50, 'yawn'], [53, 'sleepy'], [60, 'sleep']];
export const stageAt = seconds => STAGES.filter(([from]) => seconds >= from).length;

function draw(node, mood, move = '', wear = node.look.wear) {
  node.className = `mascot ${mood} ${node.look.size} ${move}`;
  node.innerHTML = mascotSvg(mood, wear);
}

function rest(node) {
  clearInterval(node.timer);
  draw(node, node.look.mood);
}

export function act(node, mood, move, ms) {
  clearInterval(node.timer);
  draw(node, mood, move);
  node.timer = setTimeout(() => rest(node), ms);
}

export const dance = node => act(node, TRICKS.dance.mood, 'dance', TRICKS.dance.ms);

let recent = [];
// A different trick each time; none returns until most of the others have been seen.
export function trick(node) {
  const name = shuffle(Object.keys(TRICKS).filter(t => !recent.includes(t)))[0];
  recent = [...recent, name].slice(-5);
  const { mood, ms } = TRICKS[name];
  if (name !== 'hats') return act(node, mood, name, ms);
  clearInterval(node.timer);
  const hats = shuffle(costumes.filter(c => c !== 'none' && c !== node.look.wear)).slice(0, 5);
  const change = () => { if (hats.length) draw(node, mood, name, hats.pop()); else rest(node); };
  change();
  node.timer = setInterval(change, ms / 5);
}

export function watch() {
  let last = Date.now(), stage = 0;
  // The one explaining a mistake stays as he is.
  const all = () => [...document.querySelectorAll('.mascot')].filter(n => !n.closest('.feedback, [hidden]'));

  function active() {
    last = Date.now();
    const doing = STAGES[stage - 1]?.[1];
    stage = 0;
    if (doing === 'sleep') all().forEach(n => act(n, 'wow', 'awake', 1300));
    else if (doing === 'yawn' || doing === 'sleepy') all().forEach(rest);
  }
  for (const type of ['pointerdown', 'pointermove', 'keydown', 'input', 'scroll', 'wheel']) addEventListener(type, active, { capture: true, passive: true });
  document.addEventListener('visibilitychange', active);

  setInterval(() => {
    const now = document.hidden ? 0 : stageAt((Date.now() - last) / 1000);
    if (now <= stage) return;
    stage = now;
    const doing = STAGES[now - 1][1];
    if (doing === 'trick') { const [first] = all(); if (first) trick(first); return; }
    for (const n of all()) { clearInterval(n.timer); draw(n, doing, '', doing === 'sleep' ? 'nightcap' : undefined); }
  }, 1000);
}
