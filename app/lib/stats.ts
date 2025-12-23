import { GuessResult, LetterState } from './constants';

export interface GameStats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: number[]; // [wins in 1, 2, 3, 4, 5, 6 guesses]
  lastCompletedDate: string;
}

const STATS_KEY = 'dev-wordle-stats';

export function getStats(): GameStats {
  if (typeof window === 'undefined') {
    return getDefaultStats();
  }

  try {
    const stored = localStorage.getItem(STATS_KEY);
    if (!stored) return getDefaultStats();

    return JSON.parse(stored);
  } catch {
    return getDefaultStats();
  }
}

export function saveStats(stats: GameStats): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (error) {
    console.error('Failed to save stats:', error);
  }
}

export function updateStats(won: boolean, guessCount: number): GameStats {
  const stats = getStats();
  const today = new Date().toDateString();

  stats.gamesPlayed++;

  if (won) {
    stats.gamesWon++;
    // guessCount is 1-indexed, array is 0-indexed
    if (guessCount >= 1 && guessCount <= 6) {
      stats.guessDistribution[guessCount - 1]++;
    }

    // Update streak
    if (stats.lastCompletedDate === getPreviousDay()) {
      stats.currentStreak++;
    } else if (stats.lastCompletedDate !== today) {
      stats.currentStreak = 1;
    }

    stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak);
  } else {
    // Lost - reset current streak
    if (stats.lastCompletedDate !== today) {
      stats.currentStreak = 0;
    }
  }

  stats.lastCompletedDate = today;
  saveStats(stats);

  return stats;
}

export function resetStats(): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(STATS_KEY);
  } catch (error) {
    console.error('Failed to reset stats:', error);
  }
}

export function getShareText(
  guessResults: GuessResult[],
  won: boolean,
  answer: string
): string {
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });

  const title = `Dev Wordle ${today}`;
  const attempts = won ? `${guessResults.length}/6` : 'X/6';

  const grid = guessResults
    .map(({ states }) => {
      return states
        .map((state) => {
          switch (state) {
            case LetterState.CORRECT:
              return '🟩';
            case LetterState.PRESENT:
              return '🟨';
            default:
              return '⬛';
          }
        })
        .join('');
    })
    .join('\n');

  return `${title}\n${attempts}\n\n${grid}`;
}

function getDefaultStats(): GameStats {
  return {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    maxStreak: 0,
    guessDistribution: [0, 0, 0, 0, 0, 0],
    lastCompletedDate: '',
  };
}

function getPreviousDay(): string {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toDateString();
}
