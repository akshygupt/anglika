export const audioName = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const fillFrame = (frame, words) => frame.replace('…', words);

export function shuffle(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

export function checkOrder(step, words) {
  const answer = words.join(' ');
  if (answer === step.words.join(' ')) return { correct: true };
  const known = (step.mistakes || []).find(m => answer.toLowerCase().startsWith(`${m.starts.toLowerCase()} `));
  if (known) return { correct: false, why: known.why };
  if (!step.rule) return { correct: false, why: step.why };
  const at = words.findIndex((w, i) => w !== step.words[i]);
  const place = at ? `Μέχρι το «${words.slice(0, at).join(' ')}» είναι σωστό. Μετά έρχεται το «${step.words[at]}».` : `Ξεκίνα με το «${step.words[0]}».`;
  return { correct: false, why: `${place} ${step.rule}` };
}

// The word-order rule for a sentence, or nothing when the sentence makes a poor puzzle.
function orderRule(sentence) {
  const length = sentence.split(' ').length;
  if (length < 4 || length > 9) return null;
  if (/^(Who|What|Where|When|Why|Which|How) /.test(sentence)) return 'Στις ερωτήσεις, το «is», το «are», το «was» ή το «do» συνήθως μπαίνει πριν από αυτόν ή αυτό για το οποίο ρωτάμε.';
  const [helper] = /^(Can|Could|Would|Do|Does|Did|Have|Has|Is|Are)(?= )/.exec(sentence) || [];
  if (helper && sentence.endsWith('?')) return `Σε αυτή την ερώτηση, πρώτα μπαίνει το «${helper}» και αμέσως μετά για ποιον ή για τι ρωτάμε.`;
  if (/^(I|My|The|This|It|We|Our|He|She|They|You) /.test(sentence)) return 'Στα αγγλικά λέμε πρώτα για ποιον ή για τι μιλάμε, μετά το ρήμα και στο τέλος τα υπόλοιπα.';
  return null;
}

export function orderQuestion(en, el) {
  const rule = orderRule(en);
  return rule && { type: 'order', hint: el, words: en.split(' '), rule };
}

const questions = {
  gap(word, others) {
    const pattern = new RegExp(`\\b${word.en}\\b`, 'i');
    if (!pattern.test(word.example)) return null;
    return { type: 'choose', question: 'Τι λείπει;', prompt: word.example.replace(pattern, '____'), hint: word.exampleEl, say: word.example, options: [
      { text: word.en, correct: true },
      ...others.map(o => ({ text: o.en, why: `Το «${o.en}» σημαίνει «${o.el}». Εδώ θέλουμε «${word.el}», δηλαδή «${word.en}».` })),
    ] };
  },

  order: (word, others, used) => (used.has(word.example) ? null : orderQuestion(word.example, word.exampleEl)),

  listen: (word, others) => ({ type: 'choose', question: 'Άκουσε και βρες τη σωστή εικόνα', audio: word.en, options: [
    { image: word.image, label: word.el, correct: true },
    ...others.map(o => ({ image: o.image, label: o.el, why: `Άκουσες «${word.en}», δηλαδή «${word.el}». Το «${o.el}» στα αγγλικά είναι «${o.en}».` })),
  ] }),
};
const kinds = ['gap', 'order', 'listen'];

function wordQuestion(words, i, met, used) {
  // Wrong answers come from words already met; the first pair borrows the next word.
  const pool = words.slice(0, Math.max(met, 3)).filter(w => w !== words[i]);
  const others = [pool[i % pool.length], pool[(i + 1) % pool.length]];
  for (let n = 0; n < kinds.length; n++) {
    const question = questions[kinds[(i + n) % kinds.length]](words[i], others, used);
    if (question) return { ...question, learns: words[i].en };
  }
}

// One mixed Lesson per Topic: two new words, practice, then a phrase and a bigger exercise.
export function lessonOf(topic) {
  const { words, phrases, build, exercises } = topic;
  const puzzles = new Set(exercises.filter(x => x.type === 'order').map(x => x.words.join(' ')));
  const activities = [];
  for (let i = 0; i < Math.max(build.length, exercises.length); i++) {
    if (exercises[i]) activities.push(exercises[i]);
    if (build[i]) activities.push({ type: 'build', ...build[i] });
  }
  const steps = [{ type: 'intro', image: topic.image, title: topic.title, text: 'Θα μάθεις λέξεις και φράσεις και θα φτιάξεις δικές σου προτάσεις. Πάτησέ με πάνω δεξιά όποτε θέλεις βοήθεια ή για να γυρίσεις στην αρχική. Θα συνεχίσεις από το ίδιο σημείο.' }];
  for (let at = 0; at < words.length; at += 2) {
    const round = at / 2, pair = words.slice(at, at + 2);
    steps.push(...pair.map(w => ({ type: 'word', ...w })));
    steps.push(...pair.map((_, i) => wordQuestion(words, at + i, at + pair.length, puzzles)));
    const phrase = phrases[round];
    if (phrase) {
      steps.push({ type: 'phrase', ...phrase });
      const puzzle = !puzzles.has(phrase.en) && orderQuestion(phrase.en, phrase.el);
      if (puzzle) steps.push(puzzle);
    }
    if (activities.length) steps.push(activities.shift());
  }
  steps.push(...activities, { type: 'message', ...topic.message },
    { type: 'done', title: 'Μπράβο!', text: 'Τελείωσες όλη την κατηγορία. Κράτησε αυτές τις φράσεις:', phrases: phrases.slice(0, 3).map(p => p.en) });
  return steps;
}

// The right answer is read aloud, unless it is in Greek.
export function spoken(s) {
  const { text = '' } = s.options.find(o => o.correct);
  return /[Α-Ωα-ωά-ώ]/.test(text) ? '' : text;
}

// A Grammar Rule: the Explanation with examples, then practice with the same trick as a hint.
export const ruleSteps = rule => [{ type: 'rule', ...rule }, ...rule.questions.map(q => ({ ...q, tip: rule.trick }))];

// Every English text a step can play, so recordings can be made and checked.
export function stepTexts(s) {
  switch (s.type) {
    case 'word': return [s.en, s.example];
    case 'phrase': return [s.en];
    case 'rule': return s.examples.map(x => x.en);
    case 'build': return s.options.map(o => fillFrame(s.frame, o.en));
    case 'choose': return [s.audio, s.say ?? spoken(s), ...(s.clues || [])].filter(Boolean);
    case 'order': return [s.say ?? s.words.join(' ')].filter(Boolean);
    case 'done': return s.phrases;
    case 'pay': return [s.audio];
    case 'memory': case 'matching': return s.words.map(w => w.en);
    case 'clock': return [s.audio];
    case 'mistake': return [s.say];
    case 'hidden': return [s.word.en];
    case 'shelf': return s.audio ? [s.audio] : s.items.map(w => w.en);
    default: return [];
  }
}
