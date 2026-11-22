# Albrecht Matyáš — 1-on-1 Review

- **Status**: ✅ On time
- **Test Score**: **18 / 24** functional (**36 / 42** full suite)
- **Vibe Score**: **6 / 10** (Hybrid AI + manual edits)
- **Similarity Alert**: 🚨 **99% CLONE OF STRATIL VLADIMÍR (`Stratil.js`)**

---

## 1. The Clone Evidence (Albrecht vs Stratil)
- `Albrecht.js` (on time) and `Stratil.js` (late) are **line-for-line identical** across 360 lines:
  - Same helper `matchesValue(value, wanted)` (L102).
  - Same cache key `JSON.stringify([list, filter])` (L121).
  - Same `showIds(query)` test wrapper (L285) and identical 11 console tests (`TEST 1 - Status watching` ... `TEST 11 - Statistiky Naruto`).
- **Only difference**: Albrecht uses `let` for every variable; Stratil replaced every `let` with `const` and removed 3 lines in `sanitize` (L80–82: `if (status === "unknown") status = "plan to watch"`).

---

## 2. Why 6 Tests Fail
- **`matchesValue(value, wanted)` (L102–113) uses strict `===` without `.includes()` or `.toLowerCase()`**:
  ```javascript
  function matchesValue(value, wanted) {
      if (Array.isArray(value)) {
          for (let i = 0; i < value.length; i++) {
              if (value[i] === wanted) return true;
          }
          return false;
      }
      return value === wanted;
  }
  ```
- Fails every substring and case-insensitive test:
  - `title: "s"` $\to$ `[]` (expects substring match, does exact `===`).
  - `genres: "sci"` $\to$ `[]` (expects substring match).
  - `genres: ["action", "fantasy"]` $\to$ `[]` (lowercase `"action"` !== `"Action"`).

---

## 3. Sniper Questions for 1-on-1
1. **The Clone Question**: *"Did you and Stratil work together, or who sent the file to whom?"*
2. **The Substring Failure (L102)**: *"Your code fails when searching `{ title: 'Naruto' }` if the title is `'Naruto: Shippuden'`. Look at `matchesValue` on line 102 — why does it miss it, and how do you fix it?"*
3. **Cache Key Mechanics (L121)**: *"On line 121 you wrote `let filterKey = JSON.stringify([list, filter])` and on line 125 `results = searchCache[filterKey].slice()`. Why did you put `.slice()` there?"*
   - *(Trap: If he doesn't know `.sort()` mutates the cached array in place without `.slice()`, he didn't write the cache logic.)*
