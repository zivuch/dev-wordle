import { GameStats } from '../lib/stats';

interface StatsModalProps {
  stats: GameStats;
  onShare?: () => void;
  gameWon?: boolean;
  gameLost?: boolean;
}

export default function StatsModal({ stats, onShare, gameWon, gameLost }: StatsModalProps) {
  const winPercentage =
    stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0;

  const maxGuessCount = Math.max(...stats.guessDistribution, 1);

  return (
    <div className="text-vscode-text space-y-6">
      <div className="grid grid-cols-4 gap-4 text-center">
        <div>
          <div className="text-3xl font-bold text-vscode-accent">{stats.gamesPlayed}</div>
          <div className="text-xs uppercase text-vscode-text/60">Played</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-vscode-accent">{winPercentage}</div>
          <div className="text-xs uppercase text-vscode-text/60">Win %</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-vscode-accent">{stats.currentStreak}</div>
          <div className="text-xs uppercase text-vscode-text/60">Current</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-vscode-accent">{stats.maxStreak}</div>
          <div className="text-xs uppercase text-vscode-text/60">Max</div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold mb-3">Guess Distribution</h3>
        <div className="space-y-1">
          {stats.guessDistribution.map((count, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-4 text-sm font-mono">{index + 1}</div>
              <div className="flex-1 bg-vscode-border rounded overflow-hidden">
                <div
                  className="bg-correct text-white text-sm font-bold px-2 py-1 text-right transition-all duration-300"
                  style={{
                    width: count > 0 ? `${(count / maxGuessCount) * 100}%` : '8%',
                    minWidth: count > 0 ? '2rem' : '0',
                  }}
                >
                  {count > 0 ? count : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {(gameWon || gameLost) && onShare && (
        <div className="border-t border-vscode-border pt-4">
          <button
            onClick={onShare}
            className="w-full bg-vscode-accent hover:bg-vscode-accent/80 text-white font-bold py-3 px-4 rounded transition-colors"
          >
            Share Results
          </button>
          {gameWon && (
            <p className="text-center text-sm text-correct mt-2">You won! Great job!</p>
          )}
          {gameLost && (
            <p className="text-center text-sm text-present mt-2">Better luck next time!</p>
          )}
        </div>
      )}
    </div>
  );
}
