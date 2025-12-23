export enum LetterState {
  EMPTY = 'empty',
  ABSENT = 'absent',
  PRESENT = 'present',
  CORRECT = 'correct',
}

export type GameStatus = 'playing' | 'won' | 'lost';

export interface GameSettings {
  hardMode: boolean;
  soundEnabled: boolean;
  colorBlindMode: boolean;
}

export interface GuessResult {
  guess: string;
  states: LetterState[];
}

export const MAX_ATTEMPTS = 6;
export const WORD_LENGTH = 5;
export const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫'],
];
