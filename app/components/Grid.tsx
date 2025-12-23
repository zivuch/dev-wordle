import Tile from './Tile';
import { GuessResult, LetterState, MAX_ATTEMPTS, WORD_LENGTH } from '../lib/constants';

interface GridProps {
  guessResults: GuessResult[];
  currentGuess: string;
  shouldShake: boolean;
  shouldFlip: boolean;
}

export default function Grid({ guessResults, currentGuess, shouldShake, shouldFlip }: GridProps) {
  const empties = Array(MAX_ATTEMPTS - guessResults.length - (currentGuess ? 1 : 0)).fill('');

  return (
    <div className="flex flex-col gap-1.5">
      {/* Completed guesses */}
      {guessResults.map((result, rowIndex) => (
        <div key={`guess-${rowIndex}`} className="flex gap-1.5 justify-center">
          {result.guess.split('').map((letter, colIndex) => (
            <Tile
              key={`tile-${rowIndex}-${colIndex}`}
              letter={letter}
              state={result.states[colIndex]}
              shouldFlip={shouldFlip && rowIndex === guessResults.length - 1}
              animationDelay={colIndex * 100}
            />
          ))}
        </div>
      ))}

      {/* Current guess row */}
      {currentGuess && (
        <div
          className={`flex gap-1.5 justify-center ${shouldShake ? 'animate-shake' : ''}`}
        >
          {Array.from({ length: WORD_LENGTH }).map((_, colIndex) => {
            const letter = currentGuess[colIndex] || '';
            return (
              <Tile
                key={`current-${colIndex}`}
                letter={letter}
                state={LetterState.EMPTY}
                shouldPop={letter !== '' && colIndex === currentGuess.length - 1}
              />
            );
          })}
        </div>
      )}

      {/* Empty rows */}
      {empties.map((_, rowIndex) => (
        <div key={`empty-${rowIndex}`} className="flex gap-1.5 justify-center">
          {Array.from({ length: WORD_LENGTH }).map((_, colIndex) => (
            <Tile
              key={`empty-tile-${rowIndex}-${colIndex}`}
              letter=""
              state={LetterState.EMPTY}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
