# SyntaxRun

A minimalist, high-performance code typing test for programmers. Type real code snippets instead of random dictionary words, and measure your speed and accuracy with syntax-aware feedback.

Inspired by Monkeytype, built for developers.

---

## Features

- **Real code snippets** -- type actual functions, classes, and queries instead of prose.
- **11 languages** -- JavaScript, Python, CSS, Rust, C++, PHP, Kotlin, Go, Swift, Dart, SQL.
- **Syntax highlighting** -- Shiki-powered ghost text with per-character token colors from the Vitesse Dark theme.
- **Ghost text overlay** -- source code is displayed faintly; your input renders directly on top with instant color feedback (correct = syntax color, incorrect = red).
- **Live stats** -- real-time WPM, raw WPM, and accuracy updated every second.
- **Animated caret** -- smooth spring-physics caret that follows your cursor position.
- **Smart indentation** -- Enter auto-consumes leading whitespace; Tab maps to spaces.
- **Result summary** -- post-test screen with WPM, accuracy, consistency, character counts, and a speed-over-time area chart.
- **Configurable timer** -- 30s, 60s, or 120s test durations.
- **Deep dark theme** -- Zinc-950 based palette with JetBrains Mono font.
- **Zero-lag input** -- external store pattern with `useSyncExternalStore` prevents React re-renders on every keystroke.

## Tech Stack

| Layer               | Technology              |
| ------------------- | ----------------------- |
| Framework           | Next.js 16 (App Router) |
| Language            | TypeScript              |
| Styling             | Tailwind CSS v4         |
| Animation           | Framer Motion           |
| Syntax Highlighting | Shiki                   |
| Charts              | Recharts                |
| Icons               | Lucide React            |

## Project Structure

```
src/
  app/
    layout.tsx          -- root layout with JetBrains Mono font
    page.tsx            -- main page orchestrator
    globals.css         -- theme variables, global styles
  components/
    TopBar.tsx          -- logo, language dropdown, timer selector, reset
    TypingArea.tsx      -- ghost text + typed overlay + animated caret
    LiveStats.tsx       -- real-time WPM / accuracy / countdown
    ResultSummary.tsx   -- post-test stats grid + speed chart
  hooks/
    useTypingTest.ts    -- core typing engine (external store pattern)
  lib/
    highlighter.ts      -- Shiki highlighter setup + token extraction
  data/
    snippets.ts         -- code snippets for all 11 languages
```

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
git clone https://github.com/<your-username>/syntaxrun.git
cd syntaxrun
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Keyboard Shortcuts

| Key   | Action                                   |
| ----- | ---------------------------------------- |
| Esc   | Reset the test with a new random snippet |
| Tab   | Insert indentation (up to 4 spaces)      |
| Enter | Newline + auto-consume leading whitespace |

## How It Works

1. A random code snippet is selected for the chosen language.
2. Shiki tokenizes the snippet and produces a per-character color map.
3. The ghost layer renders the full snippet in faded syntax colors.
4. As you type, the overlay layer colors each character: syntax color for correct, red for incorrect, transparent for untyped.
5. The typing store tracks cursor position, correctness, and timing using a mutable external store -- React only re-renders on timer ticks (1/s), not on every keystroke.
6. When the timer expires or the snippet is completed, the result screen shows final stats and a speed chart.

## License

MIT
