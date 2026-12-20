// How the mascot on the home screen ends the play: on the third press he shrinks by himself and goes away for a minute.
export const PRESSES = 3, AWAY = 60000;
// Milliseconds after that press, and his size from then on.
export const SHRINK = [[0, 0.75], [1400, 0.5], [2800, 0.25], [4200, 0]];
