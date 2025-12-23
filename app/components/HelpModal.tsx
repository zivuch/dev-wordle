import Tile from './Tile';
import { LetterState } from '../lib/constants';

export default function HelpModal() {
  return (
    <div className="text-vscode-text space-y-6">
      <section>
        <h3 className="text-lg font-bold mb-2">How to Play</h3>
        <ul className="space-y-2 text-sm">
          <li>• Guess the programming term in 6 tries</li>
          <li>• Each guess must be a valid 5-letter dev term</li>
          <li>• After each guess, the tile colors show how close you were</li>
        </ul>
      </section>

      <section>
        <h3 className="text-lg font-bold mb-3">Examples</h3>

        <div className="space-y-4">
          <div>
            <div className="flex gap-1 mb-2">
              <Tile letter="A" state={LetterState.CORRECT} />
              <Tile letter="S" state={LetterState.EMPTY} />
              <Tile letter="Y" state={LetterState.EMPTY} />
              <Tile letter="N" state={LetterState.EMPTY} />
              <Tile letter="C" state={LetterState.EMPTY} />
            </div>
            <p className="text-sm">
              <span className="font-bold text-correct">A</span> is in the word and in the correct spot
            </p>
          </div>

          <div>
            <div className="flex gap-1 mb-2">
              <Tile letter="R" state={LetterState.EMPTY} />
              <Tile letter="E" state={LetterState.PRESENT} />
              <Tile letter="D" state={LetterState.EMPTY} />
              <Tile letter="U" state={LetterState.EMPTY} />
              <Tile letter="X" state={LetterState.EMPTY} />
            </div>
            <p className="text-sm">
              <span className="font-bold text-present">E</span> is in the word but in the wrong spot
            </p>
          </div>

          <div>
            <div className="flex gap-1 mb-2">
              <Tile letter="F" state={LetterState.EMPTY} />
              <Tile letter="E" state={LetterState.EMPTY} />
              <Tile letter="T" state={LetterState.EMPTY} />
              <Tile letter="C" state={LetterState.ABSENT} />
              <Tile letter="H" state={LetterState.EMPTY} />
            </div>
            <p className="text-sm">
              <span className="font-bold text-absent">C</span> is not in the word at all
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-bold mb-2">Hard Mode</h3>
        <p className="text-sm">
          Any revealed hints must be used in subsequent guesses:
        </p>
        <ul className="space-y-1 text-sm mt-2">
          <li>• Green letters must stay in the same position</li>
          <li>• Yellow letters must be included somewhere</li>
        </ul>
      </section>

      <section className="border-t border-vscode-border pt-4">
        <h3 className="text-lg font-bold mb-2">Dev Tips</h3>
        <ul className="space-y-1 text-sm">
          <li>• Think about your daily workflow (ASYNC, FETCH, STATE)</li>
          <li>• Common prefixes: RE-, UN-</li>
          <li>• Popular frameworks and tools</li>
          <li>• Data types and keywords</li>
        </ul>
      </section>
    </div>
  );
}
