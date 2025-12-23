import { LetterState } from '../lib/constants';

interface TileProps {
  letter: string;
  state: LetterState;
  animationDelay?: number;
  shouldFlip?: boolean;
  shouldPop?: boolean;
  shouldShake?: boolean;
}

export default function Tile({
  letter,
  state,
  animationDelay = 0,
  shouldFlip = false,
  shouldPop = false,
  shouldShake = false,
}: TileProps) {
  const getStateClass = () => {
    switch (state) {
      case LetterState.CORRECT:
        return 'bg-correct border-correct';
      case LetterState.PRESENT:
        return 'bg-present border-present';
      case LetterState.ABSENT:
        return 'bg-absent border-absent';
      default:
        return 'bg-vscode-surface border-vscode-border';
    }
  };

  const getAnimationClass = () => {
    if (shouldFlip) return 'animate-flip';
    if (shouldPop) return 'animate-pop';
    if (shouldShake) return 'animate-shake';
    return '';
  };

  return (
    <div
      className={`
        w-14 h-14 sm:w-16 sm:h-16 border-2
        flex items-center justify-center
        text-2xl sm:text-3xl font-bold font-mono
        text-vscode-text uppercase
        transition-colors duration-300
        ${getStateClass()}
        ${getAnimationClass()}
        ${letter ? 'border-vscode-accent' : ''}
      `}
      style={{
        animationDelay: shouldFlip ? `${animationDelay}ms` : '0ms',
      }}
      data-state={state}
    >
      {letter}
    </div>
  );
}
