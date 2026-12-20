// The mascot: a purple brain with moods and costumes, drawn as one SVG string.
const LUMPS = [[38, 46, 19], [60, 39, 20], [82, 46, 19], [29, 65, 18], [91, 65, 18], [45, 76, 21], [75, 76, 21], [60, 62, 26]]
  .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');

const eye = (x, look) => `<g class="eye"><ellipse cx="${x}" cy="67" rx="9" ry="10.5" fill="#fff" stroke="#2b1055" stroke-width="2"/><g class="pupil"><circle cx="${x + look[0]}" cy="${67 + look[1]}" r="5" fill="#2b1055"/><circle cx="${x + look[0] + 1.8}" cy="${65 + look[1]}" r="1.7" fill="#fff"/></g></g>`;
const eyes = look => eye(48, look) + eye(72, look);
const line = d => `<path d="${d}" fill="none" stroke="#2b1055" stroke-width="3" stroke-linecap="round"/>`;

const lid = x => `<path d="M${x - 9.5} 69v-3a9.5 11 0 0 1 19 0v3z" fill="#8f45dd" stroke="#2b1055" stroke-width="2" stroke-linejoin="round"/>`;
const zed = (x, y, s) => `<path class="zed" d="M${x} ${y}h${s}l${-s} ${s}h${s}"/>`;

const MOODS = {
  idle: { face: eyes([1, 1]) + line('M53 84q7 6 14 0'), arms: 'M24 76q-9 5-8 14M96 76q9 5 8 14' },
  happy: { face: line('M40 68q8-11 16 0M64 68q8-11 16 0') + '<path d="M50 80h20q-2 13-10 13t-10-13z" fill="#ff5fa8" stroke="#2b1055" stroke-width="2.5"/>', arms: 'M24 72q-12-6-12-20M96 72q12-6 12-20' },
  think: { face: eyes([2, -3]) + line('M55 86h10M40 52l12 3M80 50l-11 1'), arms: 'M24 78q-10 4-8 14M96 80q4 16-20 14' },
  wow: { face: eyes([0, 0]) + '<ellipse cx="60" cy="86" rx="5" ry="6" fill="#2b1055"/>' + line('M42 50q6-5 12-1M66 49q6-4 12 1'), arms: 'M24 74q-12 0-16-10M96 74q12 0 16-10' },
  wink: { face: eye(48, [1, 1]) + line('M64 69q8-8 16 0M51 82q9 8 18 0') + '<path d="M60 86h9v5q-1 5-5 5t-4-5z" fill="#ff5fa8" stroke="#2b1055" stroke-width="2"/>', arms: 'M24 76q-9 5-8 14M96 72q12-6 12-20' },
  gum: { face: eyes([0, 2]) + '<circle class="bubble" cx="60" cy="87" r="15" fill="#ff8fc4" stroke="#2b1055" stroke-width="2"/>', arms: 'M24 76q-9 5-8 14M96 76q9 5 8 14' },
  cross: { face: eye(48, [4, 1]) + eye(72, [-4, 1]) + line('M50 82h20') + '<path d="M56 82h11v9q-1 6-5.5 6t-5.5-6z" fill="#ff5fa8" stroke="#2b1055" stroke-width="2"/>', arms: 'M24 72q-14-2-14-18M96 72q14-2 14-18' },
  dizzy: { face: line('M48 67m-8 0a8 8 0 1 1 8 8a5 5 0 1 1 3-9M72 67m-8 0a8 8 0 1 1 8 8a5 5 0 1 1 3-9M50 88q5-6 10 0t10 0'), arms: 'M24 76q-14 2-18-8M96 76q14 2 18-8' },
  puff: { face: line('M41 66h14M65 66h14') + '<g fill="#ff8fc4" stroke="#2b1055" stroke-width="2"><circle cx="42" cy="83" r="11"/><circle cx="78" cy="83" r="11"/></g>' + line('M57 84q3-3 6 0'), arms: 'M24 76q-9 5-8 14M96 76q9 5 8 14' },
  knock: { face: eyes([0, 1]) + line('M54 83q6 5 12 0') + '<g class="fist"><path d="M96 74q10 4 4 14" fill="none" stroke="#2b1055" stroke-width="6" stroke-linecap="round"/><rect x="82" y="84" width="26" height="22" rx="9" fill="#a55cf0" stroke="#2b1055" stroke-width="3"/><path d="M89 85v9M95 85v9M101 85v9" fill="none" stroke="#2b1055" stroke-width="2.5" stroke-linecap="round"/></g>', arms: 'M24 76q-9 5-8 14M96 74q4 2 5 6' },
  yawn: { face: line('M40 63l13 5-13 5M80 63l-13 5 13 5') + '<g class="maw"><ellipse cx="60" cy="87" rx="10" ry="11" fill="#2b1055"/><ellipse cx="60" cy="93" rx="6" ry="4" fill="#ff5fa8"/></g>', arms: 'M24 72q-14-8-14-26M96 72q14-8 14-26' },
  sleepy: { face: eyes([0, 2]) + lid(48) + lid(72) + line('M55 86h10'), arms: 'M24 78q-7 6-6 14M96 78q7 6 6 14' },
  sleep: { face: line('M40 68q8 7 16 0M64 68q8 7 16 0') + '<ellipse cx="60" cy="85" rx="4" ry="3.5" fill="#2b1055"/>' + `<g fill="none" stroke="#4de8ff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${zed(92, 36, 8)}${zed(102, 20, 10)}${zed(110, 0, 12)}</g>`, arms: 'M24 78q-7 6-6 14M96 78q7 6 6 14' },
};

const shape = 'stroke="#2b1055" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const COSTUMES = {
  none: '',
  teacher: `<g ${shape}><path d="M60 4l34 13-34 13-34-13z" fill="#2f3f8f"/><path d="M44 24v9q16 7 32 0v-9" fill="#2f3f8f"/><path d="M92 18v15" fill="none" stroke="#ffd84a"/><circle cx="92" cy="35" r="3" fill="#ffd84a"/></g>`,
  chef: `<g ${shape}><path d="M43 31V19q-11-3-7-12 5-7 13-3 4-6 11-6t11 6q8-4 13 3 4 9-7 12v12z" fill="#fff"/><path d="M43 24h34" fill="none"/></g><path d="M60 80q-6-5-13 1 6 4 13 1 7 3 13-1-7-6-13-1z" fill="#2b1055"/>`,
  captain: `<g ${shape}><path d="M36 22q2-16 24-16t24 16z" fill="#fff"/><path d="M36 22h48v8H36z" fill="#1f5fbf"/><path d="M42 30h36q-4 8-18 8t-18-8z" fill="#2b1055"/><path d="M60 10v9M56 15h8" stroke="#ffd84a" fill="none"/></g>`,
  helmet: `<g ${shape}><path d="M32 33q0-28 28-28t28 28z" fill="#ff5f5f"/><path d="M50 7q-4 12-4 26M70 7q4 12 4 26" fill="none" stroke="#fff"/><path d="M28 33h64" fill="none" stroke-width="5"/></g>`,
  tophat: `<g ${shape}><path d="M42 28V0h36v28z" fill="#2f3f8f"/><path d="M42 20h36v8H42z" fill="#ff5fa8"/><path d="M32 29h56" fill="none" stroke-width="6"/><path d="M60 98l-13-7v14zM60 98l13-7v14z" fill="#ff5fa8"/></g>`,
  sunglasses: `<g ${shape}><path d="M36 58h22v9q-2 9-11 9t-11-9zM62 58h22v9q-2 9-11 9t-11-9z" fill="#1c1440"/><path d="M58 61h4M36 60l-9-4M84 60l9-4" fill="none"/><path d="M41 62l5 7M67 62l5 7" stroke="#4de8ff" fill="none"/></g>`,
  crown: `<g ${shape}><path d="M38 31l-5-24 15 12L60 2l12 17 15-12-5 24z" fill="#ffd84a"/><circle cx="60" cy="23" r="3.5" fill="#ff5fa8"/><circle cx="46" cy="25" r="2.5" fill="#4de8ff"/><circle cx="74" cy="25" r="2.5" fill="#4de8ff"/></g>`,
  cinema: `<g ${shape}><path d="M35 57h23v19H35z" fill="#ff5f5f"/><path d="M62 57h23v19H62z" fill="#35b6ff"/><path d="M31 57h58" fill="none" stroke="#fff" stroke-width="4"/></g>`,
  detective: `<g ${shape}><path d="M36 28q2-22 24-22t24 22z" fill="#b5803f"/><path d="M24 31q10-7 18-3h36q8-4 18 3-10 5-18 3H42q-8 2-18-3z" fill="#8f5f28"/><path d="M60 6v22M47 11q-3 8-3 17M73 11q3 8 3 17" fill="none"/><circle cx="102" cy="86" r="11" fill="#bff3ff" fill-opacity=".6"/><path d="M109 95l7 10" fill="none" stroke-width="5"/></g>`,
  strawhat: `<g ${shape}><path d="M40 28q0-22 20-22t20 22z" fill="#ffdf7a"/><path d="M40 21h40v8H40z" fill="#ff5f5f"/><ellipse cx="60" cy="31" rx="38" ry="6" fill="#ffdf7a"/></g>`,
  cowboy: `<g ${shape}><path d="M42 27q-2-24 10-20 8 5 16 0 12-4 10 20z" fill="#a9662e"/><path d="M42 21h36v7H42z" fill="#ffd84a"/><path d="M18 20q10 14 42 13 32 1 42-13-2 20-42 20T18 20z" fill="#a9662e"/></g>`,
  headphones: `<g ${shape}><path d="M21 62q-2-50 39-50t39 50" fill="none" stroke="#ff5fa8" stroke-width="6"/><rect x="11" y="56" width="15" height="24" rx="6" fill="#4de8ff"/><rect x="94" y="56" width="15" height="24" rx="6" fill="#4de8ff"/></g>`,
  pirate: `<g ${shape}><path d="M22 31Q30 4 60 4t38 27q-38-12-76 0z" fill="#c22a4a"/><circle cx="60" cy="15" r="5" fill="#fff"/><path d="M50 24l20-4M50 20l20 4" stroke="#fff" fill="none"/><path d="M30 46l58 12" fill="none"/><path d="M62 57h20q0 18-10 18t-10-18z" fill="#2b1055"/></g>`,
  umbrella: `<g ${shape}><path d="M108 88V26" fill="none" stroke="#ffd84a" stroke-width="4"/><path d="M66 30q4-28 34-26 20 2 20 26-7-5-14 0-7-5-13 0-7-5-13 0-7-5-14 0z" fill="#4de8ff"/></g>`,
  wizard: `<g ${shape}><path d="M36 31L66-4l18 35z" fill="#1f5fbf"/><path d="M28 32q32-10 64 0-32 9-64 0z" fill="#1f5fbf"/></g><path d="M62 10l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1zM50 24l1 2 3 1-3 1-1 2-1-2-3-1 3-1zM74 22l1 2 3 1-3 1-1 2-1-2-3-1 3-1z" fill="#ffd84a"/>`,
  nightcap: `<g ${shape}><path d="M38 31Q40 4 62 4 34-4 16 22q-3 8-4 18" fill="#35b6ff"/><path d="M38 31Q42 2 64 4q18 4 19 27z" fill="#35b6ff"/><rect x="34" y="26" width="52" height="9" rx="4.5" fill="#fff"/><circle cx="12" cy="43" r="6" fill="#fff"/></g>`,
  party: `<g ${shape}><path d="M42 31L60-2l18 33z" fill="#ff5fa8"/><path d="M50 17l17-6M45 26l28-9M62 30l14-4" fill="none" stroke="#ffd84a"/><circle cx="60" cy="0" r="5" fill="#4de8ff"/></g>`,
};
export const costumes = Object.keys(COSTUMES);

const WEAR = {
  restaurant: 'chef', travel: 'captain', street: 'helmet', food: 'chef', clothes: 'tophat', shopping: 'sunglasses', family: 'crown', films: 'cinema', questions: 'detective', park: 'strawhat', animals: 'cowboy', transport: 'captain',
  health: 'teacher', yesterday: 'detective', plans: 'party', weather: 'umbrella', home: 'helmet',
  experiences: 'strawhat', work: 'tophat', opinions: 'crown', problems: 'captain', conditions: 'wizard',
  news: 'headphones', relationships: 'crown', idioms: 'pirate', debate: 'tophat', regrets: 'wizard',
  umbrella: 'umbrella', dance: 'party', letter: 'detective',
  memory: 'wizard', matching: 'crown', roots: 'teacher', math: 'umbrella', emotions: 'none', sentences: 'helmet', sounds: 'headphones', guess: 'detective', list: 'chef', pay: 'tophat', friends: 'pirate', talk: 'sunglasses', odd: 'party', clock: 'nightcap', hidden: 'detective', packing: 'strawhat', mistake: 'detective',
  greetings: 'sunglasses', colours: 'party', time: 'nightcap', routine: 'headphones', telephone: 'headphones', airport: 'captain', cooking: 'chef', technology: 'detective', phrasal: 'wizard', arts: 'cinema',
  dinner: 'chef', suitcase: 'captain',
};
export const costumeFor = id => WEAR[id] || 'teacher';

export function mascotSvg(mood = 'idle', costume = 'none') {
  const { face, arms } = MOODS[mood];
  const limbs = `<path d="${arms}M48 94v14h-7M72 94v14h7" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -8 128 122" aria-hidden="true">
<g fill="#fff" stroke="#fff" stroke-width="10">${LUMPS}${limbs} stroke-width="11"/></g>
<g stroke="#2b1055">${limbs} stroke-width="6"/></g>
<g fill="#2b1055" stroke="#2b1055" stroke-width="5">${LUMPS}</g><g fill="#a55cf0">${LUMPS}</g>
<g fill="none" stroke="#7a35c9" stroke-width="3.5" stroke-linecap="round"><path d="M60 22q-5 8 0 15t0 13M33 38q9-5 12 3t-6 10M87 38q-9-5-12 3t6 10M20 62q8-4 10 4M100 62q-8-4-10 4M29 82q7 2 9-5M91 82q-7 2-9-5"/></g>
<path d="M42 33q5-5 11-4" fill="none" stroke="#dcb4ff" stroke-width="4" stroke-linecap="round"/>
<g fill="#ff8fc4" opacity=".75"><ellipse cx="36" cy="79" rx="5" ry="3.5"/><ellipse cx="84" cy="79" rx="5" ry="3.5"/></g>
${face}${COSTUMES[costume]}</svg>`;
}
