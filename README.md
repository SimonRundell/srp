# Uncle Bob's SRP Workshop

An interactive browser-based activity that teaches and reinforces the **Single
Responsibility Principle (SRP)**, built directly from *Unit 4 Lesson 03 —
Single Responsibility Principle* (NCFE Level 2 / BTec Level 3 / T-Level
coding). Students work through the same `process_order` example from the
lesson slides, sort it into four well-behaved functions, see the refactor
revealed, then apply SRP on their own to a second function with no
scaffolding.

Uncle Bob (Robert C. Martin, the Clean Code author the Single Responsibility
Principle is associated with) narrates throughout as a mascot — not a real
likeness, just an affectionate cartoon teaching aid.

If you are a teacher picking this up without a software background, read
[TEACHING_NOTES.md](./TEACHING_NOTES.md) first — it explains the concept,
gives you model answers to the discussion questions, and walks through how
to run the lesson.

---

## What's in the activity

Five stages, run in order, no login and no backend:

| Stage | Name | What happens |
| ----- | ---- | ------------ |
| 1 | **Spot It** | Shows the messy `process_order` function from the slides and the three reflection questions ("how many jobs is this doing?") |
| 2 | **Sort It** | Student selects a line of code, then clicks the function bucket (`calculate_total`, `apply_discount`, `print_receipt`, `save_order`) it belongs in. Scored, with Uncle Bob reacting happy/sad |
| 3 | **See It** | Before/after code comparison, plus the "harder to debug / test / reuse" vs. "one job / testable" checklist from the slides |
| 4 | **Apply It** | The same sorting mechanic, but with `register_user` (the Applied Practical Task function) and **no scaffolding** — this is the independent-application stage |
| 5 | **Certified** | Confetti, final and best score, and the closing exit-ticket question ("why should a function only have one responsibility?") as an unscored discussion prompt |

Progress through a session is not saved stage-by-stage — refreshing starts
back at Stage 1. The **best score** persists in the browser's `localStorage`
(key `srpRefactorLab_progress`) so it survives a refresh, but nothing is sent
anywhere: there is no backend, no student accounts, and nothing to mark or
export. It's a formative, in-lesson tool, not a submission mechanism — the
written workbook evidence (screenshots, the 150-word explanation) described
on the lesson slides still happens separately, outside the app.

---

## Tech stack

| Tool | Role |
| ---- | ---- |
| React 19 | UI framework |
| Vite | Build tool / dev server |
| canvas-confetti | Completion celebration |

Plain JavaScript (no TypeScript), one stylesheet, no router — the five
stages are just conditional rendering driven by one piece of state in
`App.jsx`, since this is a single linear activity rather than a multi-page
app.

---

## Getting started

```sh
npm install
npm run dev
```

Open the printed `http://localhost:5173` (or whichever port Vite picks) in a
browser.

```sh
npm run build    # production build, output to dist/
npm run preview  # serve the production build locally
npm run lint     # oxlint
npm run doctor   # react-doctor diagnostics (lint, accessibility, bundle size)
```

`vite.config.js` is the default Vite React setup — nothing custom, so the
build can be dropped into any static web host (including a plain folder on
Hostinger/DreamHost-style shared hosting) with no server-side requirements.

---

## Project structure

```text
srp-refactor-lab/
├── public/
│   ├── happy_uncle_bob.png     # Uncle Bob portrait — correct answer
│   ├── sad_uncle_bob.png       # Uncle Bob portrait — wrong answer
│   ├── uncle_bob_says.png      # Uncle Bob portrait — neutral/teaching
│   ├── favicon.svg             # browser tab icon
│   └── CC_BY_NC_SA.png         # licence badge shown in the footer
│
├── src/
│   ├── App.jsx                 # root component; the 5-stage state machine
│   ├── main.jsx                 # React DOM entry point
│   ├── cmFloatAd.jsx            # shared college branding banner (self-contained, do not split up)
│   ├── index.css                # single stylesheet; design tokens + every component's styles
│   │
│   ├── data/
│   │   └── lessonContent.js     # every piece of lesson text and code, kept separate from UI logic
│   │
│   ├── hooks/
│   │   ├── useSortGame.js       # generic "sort chips into buckets" game state, used by Stages 2 and 4
│   │   └── useProgress.js       # score + best-score persistence (localStorage)
│   │
│   ├── components/
│   │   ├── UncleBob.jsx         # mascot portrait + speech bubble
│   │   ├── CodeBlock.jsx        # styled read-only Python code display
│   │   ├── ChipSortGame.jsx     # the click-to-select, click-to-place sorting UI
│   │   ├── ProgressStages.jsx   # top-of-page 5-stage progress indicator
│   │   ├── Header.jsx           # title + score + ProgressStages
│   │   └── Footer.jsx           # licence badge + CMFloatAd
│   │
│   └── stages/
│       ├── Stage1Intro.jsx
│       ├── Stage2Sort.jsx
│       ├── Stage3Reveal.jsx
│       ├── Stage4Stretch.jsx
│       └── Stage5Complete.jsx
│
├── index.html
├── vite.config.js
└── package.json
```

### Editing the lesson content

Everything a teacher would ever want to change — the messy code, the chip
labels, the bucket names and descriptions, the discussion questions, Uncle
Bob's quotes — lives in `src/data/lessonContent.js`. None of it is embedded
in a component. To change what the activity teaches (e.g. swap in a
different example function), edit that one file; the sorting mechanic,
scoring and UI do not need to change.

Each chip in `ORDER_CHIPS` / `REGISTER_CHIPS` has a `bucket` field naming
which entry in `ORDER_BUCKETS` / `REGISTER_BUCKETS` it belongs to — that's
the only thing that determines right/wrong, so adding or re-wording a chip
just means adding an object to the array with a matching `bucket` id.

---

## Interaction design

Sorting is **click-to-select, then click-to-place** rather than native HTML5
drag-and-drop. This was a deliberate choice over drag-and-drop:

- Works identically with a mouse, trackpad, touchscreen, or keyboard alone.
- No drag library dependency.
- Easier for students to use reliably on a classroom laptop mid-lesson than
  fiddly drag targets.

A wrong placement shakes the chip, flashes the bucket red, and does **not**
remove the chip from the tray — students can immediately try again. A
correct placement flashes the bucket green, awards 10 points, and moves the
chip into that bucket's "placed" list so progress is visible at a glance.
Sorting all chips in a stage awards a 50-point completion bonus.

---

## Accessibility

- Every interactive element is a real `<button>` — fully keyboard operable
  (Tab + Enter/Space), no custom drag handling to work around.
- Visible focus ring (`:focus-visible`) on every interactive element.
- Colour is never the only signal — correct/incorrect states also change
  text, icons (✓) and the Uncle Bob portrait.
- Respects `prefers-reduced-motion` (disables the chip-shake animation and
  confetti motion) and `prefers-color-scheme` (dark mode).
- Minimum 44×44px touch targets on buttons and chips.

---

## Licence

Released under Creative Commons Attribution-NonCommercial-ShareAlike 4.0
International (CC BY-NC-SA 4.0). You may share and adapt this work with
credit, for non-commercial use only, and any adaptation must carry the same
licence. Full terms:
https://creativecommons.org/licenses/by-nc-sa/4.0/

"Uncle Bob" and "Clean Code" are associated with Robert C. Martin. This
project is an independent educational work and is not affiliated with or
endorsed by Robert C. Martin or any of his publishers. The Uncle Bob artwork
is reused from a companion project (`solid-quest`) by the same author.
