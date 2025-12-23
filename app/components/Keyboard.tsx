import { LetterState, KEYBOARD_ROWS } from '../lib/constants';

interface KeyboardProps {
  onKeyPress: (key: string) => void;
  letterStates: Map<string, LetterState>;
  disabled?: boolean;
}

export default function Keyboard({ onKeyPress, letterStates, disabled = false }: KeyboardProps) {
  const getKeyClass = (key: string) => {
    if (key === 'ENTER' || key === '⌫') {
      return 'bg-vscode-accent hover:bg-vscode-accent/80 text-white';
    }

    const state = letterStates.get(key);
    switch (state) {
      case LetterState.CORRECT:
        return 'bg-correct hover:bg-correct/80';
      case LetterState.PRESENT:
        return 'bg-present hover:bg-present/80';
      case LetterState.ABSENT:
        return 'bg-absent hover:bg-absent/80';
      default:
        return 'bg-vscode-surface hover:bg-vscode-border';
    }
  };

  const handleClick = (key: string) => {
    if (disabled) return;
    onKeyPress(key);
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={`row-${rowIndex}`} className="flex gap-1 justify-center mb-1.5">
          {row.map((key) => {
            const isSpecial = key === 'ENTER' || key === '⌫';
            return (
              <button
                key={key}
                onClick={() => handleClick(key)}
                disabled={disabled}
                className={`
                  ${isSpecial ? 'px-4 sm:px-6' : 'px-2 sm:px-3'}
                  py-3 sm:py-4
                  rounded
                  font-mono font-bold text-xs sm:text-sm
                  text-vscode-text
                  border border-vscode-border
                  transition-all duration-200
                  ${getKeyClass(key)}
                  ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer active:scale-95'}
                  min-w-[32px] sm:min-w-[40px]
                `}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
