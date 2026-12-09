# Cognitive Practice Suite

Browser-based practice games for the cognitive and behavioural rounds used in campus hiring (Capgemini-style). Four self-contained modules. No sign-up, no backend, nothing to install.

**Live demo:** https://cognitive-wine.vercel.app

> **Unofficial practice tool.** Not affiliated with or endorsed by Capgemini or any assessment vendor. Questions, levels and scoring are written for practice and only approximate the real assessments.

## Modules

| Module | What it practises | Modes | Format |
|---|---|---|---|
| [Motion Challenge](https://cognitive-wine.vercel.app/motionchallenge/index.html) | Spatial reasoning, planning ahead | Timed test | 10 levels, one shared 6:00 clock |
| [Logical Reasoning](https://cognitive-wine.vercel.app/logicalReasoning/index.html) | Syllogisms, ordering, assumptions, coding-decoding, series | Practice and Test | Practice: 30 questions, no timer. Test: 10 questions, 25 minutes |
| [Behavioural Module](https://cognitive-wine.vercel.app/behaviouralModule/index.html) | Work-style and personality preferences | Practice and Test | Practice: 20 items, no timer. Test: 15 items, 25 minutes |
| [Grid Challenge](https://cognitive-wine.vercel.app/gridModule/index.html) | Working memory plus quick judgement | Timed test | 10 levels, one shared 12:00 clock |

### Motion Challenge

Slide the plastic blocks and the red ball so the ball drops into the black hole. Grey hatched rocks never move.

- Drag a piece and it moves exactly as far as you drag, stopping early at a wall, a rock or another piece.
- Tap a piece to select it, then use the arrow keys to nudge it one cell at a time.
- Boards range from 4×4 to 5×5, with more blocks and rocks as levels progress.
- **Reward per level** = (level + X)² ÷ seconds taken, where X = minimum possible moves ÷ your moves. The total score is the sum of all levels.
- Reset the current level or restart the whole test at any time.

### Logical Reasoning

Multiple-choice questions with exactly one correct answer, drawn at random from a 34-question bank.

- **Practice:** instant right/wrong feedback with an explanation after every question.
- **Test:** answers stay hidden until the end, then you get a score breakdown.
- Keyboard: `1`–`5` to choose an option, `Enter` for next.

### Behavioural Module

Each screen shows two statements side by side. Pick how strongly you agree with one over the other on a 4-point scale (strongly left, slightly left, slightly right, strongly right). There is no neutral midpoint and no right or wrong answer.

- Items come from a 21-question bank covering teamwork, adaptability, client focus, accountability and communication.
- Practice shows the style your answer leans toward; Test ends with a trait breakdown.
- Keyboard: `1`–`4` to choose a circle, `Enter` for next.

### Grid Challenge

Each level shows a field of 15 dots.

1. Dots light up one at a time for 3 seconds each.
2. After each dot, a 4-second symmetry check asks whether two figures are symmetrical (Yes or No).
3. At the end, click the dots back in the order they lit up (8 seconds plus 4 seconds per dot).

Level *n* uses *n* + 1 dots (capped at 8), and the symmetry figures get larger and denser as levels increase. **Reward per level** = level² ÷ seconds taken + number of correct symmetry answers.

## Tech

- Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.
- Each module is a single `index.html` with its own inline styles and script.
- Fonts (Space Grotesk and Inter) load from Google Fonts. The games make no other network calls.
- Hosted as a static site on Vercel.

## Project structure

```
.
├── index.html                  # Landing page linking to the four modules
├── style.css                   # Landing page styles
├── motionchallenge/
│   ├── index.html              # Game UI, engine and levels
│   └── level.js                # Level layout data (reference copy)
├── logicalReasoning/
│   └── index.html
├── behaviouralModule/
│   └── index.html
└── gridModule/
    └── index.html
```

## Run locally

```bash
git clone https://github.com/Axestein/<repo-name>.git
cd <repo-name>
python3 -m http.server 8000      # or: npx serve
```

Then open http://localhost:8000. You can also open `index.html` directly in a browser.

## Customising

- **Logical Reasoning:** edit the `BANK` array in `logicalReasoning/index.html`. Each entry has `stim`, `prompt`, `options`, `answer` (0-based index of the correct option) and `explain`.
- **Behavioural Module:** edit the `BANK` array in `behaviouralModule/index.html`. Each entry has `left`, `right`, `leftTrait` and `rightTrait`.
- **Motion Challenge:** edit the `LEVELS` array in `motionchallenge/index.html`. Each level defines `rows`, `cols`, `ball`, `hole`, `blocks`, `rocks` and `minMoves` (the par used for scoring).
- **Grid Challenge:** the timing and difficulty constants (`REVEAL_MS`, `SYMMETRY_MS`, `TOTAL_DOTS`, `TOTAL_LEVELS`) are at the top of the script in `gridModule/index.html`.

## Deploying

The site is fully static. On Vercel, import the repository, leave the build command empty and keep the root directory as the output directory.
