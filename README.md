# Dev Wordle

A programming-themed Wordle variant built with Next.js, TypeScript, and Tailwind CSS. Test your programming vocabulary by guessing 5-letter dev terms!

## Features

### Core Game
- 6 attempts to guess a 5-letter programming term
- Color feedback system (green, yellow, gray)
- 200+ programming terms including ASYNC, REDUX, FETCH, STACK, etc.
- Win/lose detection with proper game flow

### Terminal/IDE Aesthetic
- VS Code Dark+ inspired color scheme
- Monospace fonts (Consolas, Monaco)
- Terminal-style UI elements
- Professional developer aesthetic

### Animations & Polish
- Smooth tile flip animations when submitting guesses
- Shake animation for invalid words
- Pop animation when typing letters
- Fade-in transitions for modals
- Responsive design for mobile and desktop

### Statistics & Sharing
- Track games played, win percentage, and streaks
- Guess distribution histogram
- Share results as emoji grid (spoiler-free)
- Persistent stats in localStorage

### Extra Features
- **Hard Mode**: Revealed hints must be used in subsequent guesses
- **Help/Tutorial**: Interactive how-to-play guide with examples
- **Settings**: Toggle Hard Mode and other preferences
- **Keyboard Support**: Full keyboard navigation
- **Mobile Responsive**: Touch-friendly interface

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling with custom theme
- **React Hooks** - Modern state management
- **localStorage** - Client-side persistence

## Getting Started

### Prerequisites
- Node.js 18+ installed

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to play!

## Project Structure

```
app/
  components/          # React components
    Grid.tsx          # Game grid (6x5 tiles)
    Tile.tsx          # Individual letter tile
    Keyboard.tsx      # On-screen keyboard
    Header.tsx        # Game header with icons
    Modal.tsx         # Reusable modal wrapper
    HelpModal.tsx     # Tutorial content
    StatsModal.tsx    # Statistics display
    SettingsModal.tsx # Game settings
  lib/                # Core game logic
    constants.ts      # Type definitions and constants
    words.ts          # Word list and selection
    gameLogic.ts      # Validation and checking
    stats.ts          # Statistics management
  page.tsx            # Main game component
  layout.tsx          # Root layout with SEO
  globals.css         # Global styles and theme
```

## How to Play

1. Guess the programming term in 6 tries
2. Each guess must be a valid 5-letter dev term
3. After each guess, tile colors show how close you were:
   - **Green**: Letter is correct and in the right spot
   - **Yellow**: Letter is in the word but wrong spot
   - **Gray**: Letter is not in the word

## Hard Mode

When enabled, any revealed hints must be used:
- Green letters must stay in the same position
- Yellow letters must be included in your guess

## Word List

Includes 200+ programming terms across categories:
- Keywords: ASYNC, AWAIT, CONST, CLASS
- Data types: ARRAY, FLOAT, TUPLE, UNION
- Frameworks: REACT, REDUX, NGINX
- Operations: FETCH, PARSE, CACHE, MERGE
- Concepts: STACK, QUEUE, SCOPE, STATE

## Deployment

Ready to deploy to Vercel:

```bash
npm run build
```

Or deploy with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

## Development

### Adding New Words

Edit `app/lib/words.ts` and add terms to the `DEV_WORDS` array.

### Customizing Theme

Edit `tailwind.config.ts` to modify colors and animations.

### Adding Features

The codebase is modular and well-typed. Key extension points:
- Add new modals in `app/components/`
- Extend game logic in `app/lib/gameLogic.ts`
- Add stats in `app/lib/stats.ts`

## License

MIT

## Credits

Built as part of the Vibe Coding Masterclass.
Inspired by Wordle by Josh Wardle.
