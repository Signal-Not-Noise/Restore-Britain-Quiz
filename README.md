# Word Nerd — Word Card Challenge

A timed, progressive anagram-style **browser game**. Form English words from on-screen letter cards across five levels.

## How to play

1. Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).
2. Or drag the whole **WORD GAME** folder onto [Netlify Drop](https://app.netlify.com/drop) / host on GitHub Pages.

No build step, no server required for local play.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Game shell & screens |
| `styles.css` | UI styling |
| `game.js` | Core mechanics (levels, timer, scoring, generation) |
| `words.js` | ~147k English words (4–8 letters) as a `Set` |

## Rules (summary)

- **5 levels** — required word length 4 → 8
- **2 minutes** per level (timer pauses if the tab loses focus)
- Letter sets: always **12 cards** — **4 vowels** + **8 consonants**, enough valid words guaranteed
- Valid word: exact length, in dictionary, formable from cards, not already found
- **+1** normal word · **+5** secret bonus word (one per round, not revealed)
- After Level 5: final score → Play Again / Quit

## Controls

- **Click / tap** letter cards
- **Keyboard:** type letters, `Enter` submit, `Backspace` undo last, `Esc` clear
- Click a letter in the current-word tray to remove it

## Debug

After a round starts, the browser console can inspect:

```js
window.__wordNerdDebug
// { bonus, validCount, letters }
```
