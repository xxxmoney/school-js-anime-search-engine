# Fiala Dominik — 1-on-1 Review

- **Status**: ⏰ **LATE SUBMISSION**
- **Test Score**: **24 / 24** functional (**42 / 42** full suite)
- **Vibe Score**: **9 / 10** (Very clean, dense modern ES6+ functional style)
- **Similarity Alert**: Independent implementation, includes the 7 test queries from `testSearchData` at the bottom (L202–215).

---

## 1. Vibe Code Fingerprints
- **Dense functional chaining & destructuring**:
  - **L91–92**: `list.filter(item => Object.entries(filter).every(([key, rule]) => { ... }))`
  - **L117**: `const { by, order = "asc" } = query.sort;`
  - **L157–160**: `Math.max(...scores)`, `Math.min(...years)`
  - **L84–88 (`checkMatch` recursion)**:
    ```javascript
    function checkMatch(val, target) {
      if (Array.isArray(val)) return val.some(v => checkMatch(v, target));
      if (typeof val === "string") return val.toLowerCase().includes(String(target).toLowerCase());
      return val === Number(target);
    }
    ```
  5-line recursive matcher that handles every type cleanly. Very characteristic of GPT-4o / Claude 3.5 output.

---

## 2. Strengths & Missing Requirements
- **Strengths**: Passes **24 / 24** functional tests. Handles edge cases well (`Number.isNaN`, case-insensitivity, dynamic `currentYear`).
- **Missing**:
  1. **Zero Caching**: Assignment required caching repeated queries. Not implemented.
  2. **Sanitize over-filters ID 22**: Line 63 requires `Number(item.episodes) > 0` and Line 66 requires `item.genres.length > 0`, which drops ID 22 (`Unknown Anime Project`, `plan to watch`, `episodes: null, genres: []`).

---

## 3. Sniper Questions for 1-on-1
1. **Destructuring in `.every()` (L92)**: *"Look at line 92: `Object.entries(filter).every(([key, rule]) => ...)`. What does `Object.entries(filter)` return, and why are there square brackets `[key, rule]` inside the function arguments?"*
2. **Recursion in `checkMatch` (L85)**: *"Trace `checkMatch(['Action', 'Fantasy'], 'Action')` on lines 84–88. How many times does `checkMatch` call itself?"*
3. **Spread in `Math.max` (L157)**: *"On line 157 you wrote `Math.max(...scores)`. What do the three dots `...` do? What happens if you just write `Math.max(scores)` without the dots?"*
   - *(Answer: `Math.max([1, 2])` returns `NaN`.)*
