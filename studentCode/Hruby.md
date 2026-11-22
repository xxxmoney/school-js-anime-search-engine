# Hrubý Maxmilián — 1-on-1 Review

- **Status**: ✅ On time
- **Test Score**: **22 / 24** functional (**40 / 42** full suite)
- **Vibe Score**: **4 / 10** (Handwritten C-style loops + manual Bubble Sort!)
- **Similarity Alert**: 🔗 Shares `toNumber(value)` helper and string-includes-number bug with `Bartak.js` (15.3%), but wrote everything using classic `for (let i = 0; ...)` loops.

---

## 1. Code Highlights (Why Vibe Score is Low)
- **Manual Bubble Sort in `search` (L182–200)**:
  ```javascript
  for (let i = 0; i < result.length; i++) {
    for (let j = 0; j < result.length - 1 - i; j++) { ... }
  }
  ```
  No LLM generates manual Bubble Sort in JS unless specifically told to avoid `.sort()`. Classic high school student move using algorithms from class!
- **Manual pagination loop (L216–218)**:
  Uses `for (let k = start; k < start + limit && k < total; k++)` instead of `.slice()`.
- **No `.filter()`, `.map()`, `.reduce()`, `.every()`, or `.some()` anywhere in the file** — 100% `for` loops.

---

## 2. Why 2 Tests Fail ( Plus 2 Minor Flaws)
1. **Numbers compared via `String().includes()` (L100)** — *Fails `Score specific 9` and `Score array [9]`*:
   ```javascript
   function matchText(itemValue, wanted) { ...
     return String(itemValue).toLowerCase().includes(String(wanted).toLowerCase());
   }
   ```
   - When filtering `{ score: 9 }`, it runs `matchText(8.93, 9)` $\to$ `"8.93".includes("9")` $\to$ `true`! Matches `8.93` and `9.32`.
2. **`sanitize` keeps ID 50 (`Corrupted Entry`) (L65–88)**:
   - Converts invalid fields to `null` via `toNumber`, but pushes all 50 items into `result`.
3. **No Caching implemented**.

---

## 3. Sniper Questions for 1-on-1
1. **The Bubble Sort (L182–200)**: *"You wrote a double `for` loop for sorting on lines 182–200 instead of `.sort()`. What is this sorting algorithm called, and why did you write `result.length - 1 - i` in the inner loop?"*
2. **The `score: 9` Bug (L100)**: *"Why does `search(list, { filter: { score: 9 } })` return anime with score `8.93` in your code? How would you fix `matchText` so numbers require `===` while strings use `.includes()`?"*
3. **Bubble Sort Mutation (L175 & L196)**: *"Does your sorting loop modify the array returned by `filterList`, or does it modify the original `list`?"*
   - *(Good check: `filterList` creates a new array `const result = []`, so mutating `result` is safe!)*
