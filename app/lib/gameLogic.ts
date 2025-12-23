import { LetterState, GuessResult, MAX_ATTEMPTS } from './constants';

export function checkGuess(guess: string, answer: string): LetterState[] {
  const guessArray = guess.toUpperCase().split('');
  const answerArray = answer.toUpperCase().split('');
  const result: LetterState[] = Array(guess.length).fill(LetterState.ABSENT);
  const answerLetterCount: Record<string, number> = {};

  // Count letters in answer
  answerArray.forEach((letter) => {
    answerLetterCount[letter] = (answerLetterCount[letter] || 0) + 1;
  });

  // First pass: mark correct letters
  guessArray.forEach((letter, i) => {
    if (letter === answerArray[i]) {
      result[i] = LetterState.CORRECT;
      answerLetterCount[letter]--;
    }
  });

  // Second pass: mark present letters
  guessArray.forEach((letter, i) => {
    if (result[i] === LetterState.CORRECT) return;

    if (answerLetterCount[letter] && answerLetterCount[letter] > 0) {
      result[i] = LetterState.PRESENT;
      answerLetterCount[letter]--;
    }
  });

  return result;
}

export function isGameWon(guesses: string[], answer: string): boolean {
  return guesses.some((guess) => guess.toUpperCase() === answer.toUpperCase());
}

export function isGameLost(guesses: string[], answer: string): boolean {
  return guesses.length >= MAX_ATTEMPTS && !isGameWon(guesses, answer);
}

export function validateHardMode(
  currentGuess: string,
  previousResults: GuessResult[]
): string | null {
  if (previousResults.length === 0) return null;

  const currentGuessUpper = currentGuess.toUpperCase();

  // Collect all revealed hints
  const correctPositions: Map<number, string> = new Map();
  const presentLetters: Set<string> = new Set();

  previousResults.forEach(({ guess, states }) => {
    states.forEach((state, index) => {
      const letter = guess[index].toUpperCase();

      if (state === LetterState.CORRECT) {
        correctPositions.set(index, letter);
      } else if (state === LetterState.PRESENT) {
        presentLetters.add(letter);
      }
    });
  });

  // Validate green letters (must be in same position)
  for (const [position, letter] of correctPositions.entries()) {
    if (currentGuessUpper[position] !== letter) {
      return `${letter} must be in position ${position + 1}`;
    }
  }

  // Validate yellow letters (must be present)
  for (const letter of presentLetters) {
    if (!currentGuessUpper.includes(letter)) {
      return `Guess must contain ${letter}`;
    }
  }

  return null;
}

export function getLetterStates(guessResults: GuessResult[]): Map<string, LetterState> {
  const letterStates = new Map<string, LetterState>();

  guessResults.forEach(({ guess, states }) => {
    states.forEach((state, index) => {
      const letter = guess[index].toUpperCase();
      const currentState = letterStates.get(letter);

      // Priority: CORRECT > PRESENT > ABSENT
      if (state === LetterState.CORRECT) {
        letterStates.set(letter, LetterState.CORRECT);
      } else if (state === LetterState.PRESENT && currentState !== LetterState.CORRECT) {
        letterStates.set(letter, LetterState.PRESENT);
      } else if (!currentState) {
        letterStates.set(letter, state);
      }
    });
  });

  return letterStates;
}
