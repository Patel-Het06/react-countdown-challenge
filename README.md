# react-countdown-challenge
A React timer game where you stop the clock as close to the target as you can without seeing it. Built to practice refs, portals and useImperativeHandle.
## Features

- Set your player name
- Four difficulty levels, each with its own independent timer
- Score based on how close you stop to the target
- Animated result dialog rendered through a portal

## How to Play

1. Type your name and click **Set Name**.
2. Pick a challenge and click **Start Challenge**.
3. Count the seconds in your head. No countdown is shown.
4. Click **Stop Challenge** before time runs out.
5. Check your result, then click **Close** to reset the timer.

| Level         | Target time |
|---------------|-------------|
| Easy          | 1 second    |
| Not Easy      | 5 seconds   |
| Getting Tough | 10 seconds  |
| Pros Only     | 15 seconds  |

### Scoring

```
score = round((1 - remainingTime / targetTime) * 100)
```

The less time left when you stop, the higher your score. If the timer reaches zero, you lose.

## Tech Stack

- React 19
- Vite
- CSS
- Google Fonts (Quicksand, Handjet)

## Getting Started

You need [Node.js](https://nodejs.org/) and npm installed.

```bash
git clone <your-repository-url>
cd <your-project-folder>
npm install
npm run dev
```

Then open the local URL shown in your terminal (usually `http://localhost:5173`).

## Project Structure

```
├── index.html                 # Page layout, header and modal root
└── src/
    ├── main.jsx               # React entry point
    ├── App.jsx                # Renders the player and challenges
    ├── index.css              # Styles and animations
    └── components/
        ├── Player.jsx         # Player name input
        ├── TimerChallenge.jsx # Timer logic for one challenge
        └── ResultModal.jsx    # Result dialog
```

## Concepts Used

- **`useRef` for DOM access:** reads the name input without tracking every keystroke in state.
- **`useRef` for persistent values:** stores each challenge's interval ID across re-renders.
- **`useImperativeHandle`:** exposes an `open()` method from the dialog to its parent.
- **`ref` as a prop:** passes a ref to a component without `forwardRef` (React 19).
- **`createPortal`:** renders the dialog into `#modal`, outside the main app tree.
- **`useState`:** tracks the player name and remaining time.
