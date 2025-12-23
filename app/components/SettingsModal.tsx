import { GameSettings } from '../lib/constants';

interface SettingsModalProps {
  settings: GameSettings;
  onSettingsChange: (settings: GameSettings) => void;
  gameInProgress: boolean;
}

export default function SettingsModal({
  settings,
  onSettingsChange,
  gameInProgress,
}: SettingsModalProps) {
  const handleToggle = (key: keyof GameSettings) => {
    onSettingsChange({
      ...settings,
      [key]: !settings[key],
    });
  };

  return (
    <div className="text-vscode-text space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between py-2 border-b border-vscode-border">
          <div>
            <div className="font-bold">Hard Mode</div>
            <div className="text-sm text-vscode-text/60">
              Any revealed hints must be used in subsequent guesses
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.hardMode}
              onChange={() => handleToggle('hardMode')}
              disabled={gameInProgress}
              className="sr-only peer"
            />
            <div
              className={`w-11 h-6 bg-vscode-border rounded-full peer
              peer-checked:bg-vscode-accent
              peer-disabled:opacity-50 peer-disabled:cursor-not-allowed
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:rounded-full after:h-5 after:w-5
              after:transition-all peer-checked:after:translate-x-full`}
            />
          </label>
        </div>

        {gameInProgress && (
          <p className="text-sm text-present">
            Settings cannot be changed during an active game
          </p>
        )}

        <div className="flex items-center justify-between py-2 border-b border-vscode-border opacity-50">
          <div>
            <div className="font-bold">Sound Effects</div>
            <div className="text-sm text-vscode-text/60">Coming soon</div>
          </div>
          <label className="relative inline-flex items-center cursor-not-allowed">
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              disabled
              className="sr-only peer"
            />
            <div
              className="w-11 h-6 bg-vscode-border rounded-full
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:rounded-full after:h-5 after:w-5"
            />
          </label>
        </div>

        <div className="flex items-center justify-between py-2 border-b border-vscode-border opacity-50">
          <div>
            <div className="font-bold">Color Blind Mode</div>
            <div className="text-sm text-vscode-text/60">High contrast colors (coming soon)</div>
          </div>
          <label className="relative inline-flex items-center cursor-not-allowed">
            <input
              type="checkbox"
              checked={settings.colorBlindMode}
              disabled
              className="sr-only peer"
            />
            <div
              className="w-11 h-6 bg-vscode-border rounded-full
              after:content-[''] after:absolute after:top-[2px] after:left-[2px]
              after:bg-white after:rounded-full after:h-5 after:w-5"
            />
          </label>
        </div>
      </div>

      <div className="border-t border-vscode-border pt-4">
        <p className="text-sm text-vscode-text/60 text-center">
          Dev Wordle v1.0 - Built with Next.js
        </p>
      </div>
    </div>
  );
}
