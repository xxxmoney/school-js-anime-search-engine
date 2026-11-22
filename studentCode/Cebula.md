# Cebula Daniel — 1-on-1 Review

- **Status**: ✅ On time (Submitted as `U10_Cebula.html`, converted to `Cebula.js`)
- **Test Score**: **24 / 24** functional (**42 / 42** full suite)
- **Vibe Score**: **1 / 10** (Authentic human code, pair-coded with teacher)
- **Grade Note**: ⭐ **GUARANTEED `1` + BONUS `1`** — Only student in class who proactively asked for help and pair-coded solution.

---

## 1. Code Snapshot & Strengths
- **Baseline reference**: Clean, honest procedural code (`for...of`, `for...in`).
- **Recursive `matches(value, condition)` (L76–127)**:
  - Properly handles string substring (`toLowerCase().includes()`), value arrays (`genres`), condition arrays (implicit OR), `{ min, max }` ranges, and `{ type, values }` (AND / OR).
  - Includes debug logs (`console.debug("Using complex filter OR")`) from pair session.
- **Passes all 24 functional test cases** out of the box.

---

## 2. Minor Caveats (Gimme Points for Discussion)
1. **`sanitize` filter trick (L68)**:
   ```javascript
   if (item.year !== 0 && item.score !== 0) { result.push(item); }
   ```
   Relies on `Number(null) === 0` to eliminate ID 22 (`score: null`) and ID 50 (`year: null`). Clever shortcut, though an anime actually scored `0` would be dropped.
2. **String sorting (L154)**:
   Uses `valueFirst - valueSecond`. Works for `score`, `year`, `episodes`, `id`, but returns `NaN` if sorting by `title`.
3. **Return metadata in `search` (L172)**:
   Returns `{ data, total }` (omits `page`, `limit`, `totalPages`), and when paginating sets `total: listed.length` instead of `result.length`.

---

## 3. Easy "Gimme" Question (To Award Second `1`)
- **Q**: *"Look at line 154 in `search`: `return valueFirst - valueSecond`. Why does that work great for `score` and `year`, and what happens if we sort by `title`?"*
  - *(Expected easy answer: Subtracting strings gives `NaN`; strings need `< / >` or `localeCompare`.)*
