'use client';

import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Grid from './components/Grid';
import Keyboard from './components/Keyboard';
import Modal from './components/Modal';
import HelpModal from './components/HelpModal';
import StatsModal from './components/StatsModal';
import SettingsModal from './components/SettingsModal';
import {
  GameStatus,
  GameSettings,
  GuessResult,
  WORD_LENGTH,
  MAX_ATTEMPTS,
} from './lib/constants';
import { getTodayWord, isValidWord } from './lib/words';
import {
  checkGuess,
  isGameWon,
  isGameLost,
  getLetterStates,
  validateHardMode,
} from './lib/gameLogic';
import { getStats, updateStats, getShareText, GameStats } from './lib/stats';

export default function Home() {
  const [answer, setAnswer] = useState('');
  const [guessResults, setGuessResults] = useState<GuessResult[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [settings, setSettings] = useState<GameSettings>({
    hardMode: false,
    soundEnabled: false,
    colorBlindMode: false,
  });
  const [stats, setStats] = useState<GameStats>(getStats());
  const [shouldShake, setShouldShake] = useState(false);
  const [shouldFlip, setShouldFlip] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Modal states
  const [showHelp, setShowHelp] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Initialize game
  useEffect(() => {
    const word = getTodayWord();
    setAnswer(word);

    // Load settings from localStorage
    if (typeof window !== 'undefined') {
      const savedSettings = localStorage.getItem('dev-wordle-settings');
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    }
  }, []);

  // Save settings
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('dev-wordle-settings', JSON.stringify(settings));
    }
  }, [settings]);

  // Show stats when game ends
  useEffect(() => {
    if (gameStatus !== 'playing') {
      setTimeout(() => setShowStats(true), 1500);
    }
  }, [gameStatus]);

  const handleKeyPress = useCallback(
    (key: string) => {
      if (gameStatus !== 'playing') return;

      if (key === 'ENTER') {
        handleSubmit();
      } else if (key === '⌫' || key === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1));
      } else if (currentGuess.length < WORD_LENGTH && /^[A-Z]$/i.test(key)) {
        setCurrentGuess((prev) => prev + key.toUpperCase());
      }
    },
    [currentGuess, gameStatus]
  );

  // Keyboard event listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toUpperCase();
      if (key === 'ENTER' || key === 'BACKSPACE' || /^[A-Z]$/.test(key)) {
        e.preventDefault();
        handleKeyPress(key === 'BACKSPACE' ? '⌫' : key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress]);

  const handleSubmit = () => {
    if (currentGuess.length !== WORD_LENGTH) {
      showError('Not enough letters');
      return;
    }

    if (!isValidWord(currentGuess)) {
      showError('Not in word list');
      triggerShake();
      return;
    }

    // Hard mode validation
    if (settings.hardMode) {
      const hardModeError = validateHardMode(currentGuess, guessResults);
      if (hardModeError) {
        showError(hardModeError);
        triggerShake();
        return;
      }
    }

    // Check guess
    const states = checkGuess(currentGuess, answer);
    const newGuessResult: GuessResult = {
      guess: currentGuess,
      states,
    };

    const newGuessResults = [...guessResults, newGuessResult];
    setGuessResults(newGuessResults);
    setCurrentGuess('');
    setShouldFlip(true);

    // Reset flip animation after completion
    setTimeout(() => setShouldFlip(false), 600);

    // Check game status
    setTimeout(() => {
      if (isGameWon(newGuessResults.map((r) => r.guess), answer)) {
        setGameStatus('won');
        const newStats = updateStats(true, newGuessResults.length);
        setStats(newStats);
      } else if (isGameLost(newGuessResults.map((r) => r.guess), answer)) {
        setGameStatus('lost');
        const newStats = updateStats(false, MAX_ATTEMPTS);
        setStats(newStats);
      }
    }, 650);
  };

  const showError = (message: string) => {
    setErrorMessage(message);
    setTimeout(() => setErrorMessage(''), 2000);
  };

  const triggerShake = () => {
    setShouldShake(true);
    setTimeout(() => setShouldShake(false), 500);
  };

  const handleShare = async () => {
    const shareText = getShareText(guessResults, gameStatus === 'won', answer);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareText);
        showError('Copied to clipboard!');
      } catch {
        showError('Failed to copy');
      }
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = shareText;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        showError('Copied to clipboard!');
      } catch {
        showError('Failed to copy');
      }
      document.body.removeChild(textArea);
    }
  };

  const handleNewGame = () => {
    setGuessResults([]);
    setCurrentGuess('');
    setGameStatus('playing');
    setAnswer(getTodayWord());
  };

  const letterStates = getLetterStates(guessResults);

  return (
    <div className="min-h-screen bg-vscode-bg flex flex-col">
      <Header
        onHelpClick={() => setShowHelp(true)}
        onStatsClick={() => setShowStats(true)}
        onSettingsClick={() => setShowSettings(true)}
      />

      <main className="flex-1 flex flex-col items-center justify-between p-4 py-8 max-w-screen-lg mx-auto w-full">
        <div className="flex-1 flex items-center justify-center">
          <Grid
            guessResults={guessResults}
            currentGuess={currentGuess}
            shouldShake={shouldShake}
            shouldFlip={shouldFlip}
          />
        </div>

        {errorMessage && (
          <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-vscode-text text-vscode-bg px-4 py-2 rounded font-bold animate-fadeIn z-50">
            {errorMessage}
          </div>
        )}

        {gameStatus !== 'playing' && (
          <div className="text-center mb-4">
            <p className="text-vscode-text font-mono mb-2">
              The word was:{' '}
              <span className="font-bold text-vscode-accent">{answer}</span>
            </p>
            <button
              onClick={handleNewGame}
              className="bg-vscode-accent hover:bg-vscode-accent/80 text-white font-bold py-2 px-6 rounded transition-colors"
            >
              Play Again
            </button>
          </div>
        )}

        <div className="w-full mt-8">
          <Keyboard
            onKeyPress={handleKeyPress}
            letterStates={letterStates}
            disabled={gameStatus !== 'playing'}
          />
        </div>
      </main>

      <Modal isOpen={showHelp} onClose={() => setShowHelp(false)} title="How to Play">
        <HelpModal />
      </Modal>

      <Modal isOpen={showStats} onClose={() => setShowStats(false)} title="Statistics">
        <StatsModal
          stats={stats}
          onShare={handleShare}
          gameWon={gameStatus === 'won'}
          gameLost={gameStatus === 'lost'}
        />
      </Modal>

      <Modal isOpen={showSettings} onClose={() => setShowSettings(false)} title="Settings">
        <SettingsModal
          settings={settings}
          onSettingsChange={setSettings}
          gameInProgress={guessResults.length > 0 && gameStatus === 'playing'}
        />
      </Modal>
    </div>
  );
}
