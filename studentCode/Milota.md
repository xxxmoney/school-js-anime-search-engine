# Milota Adam — 1-on-1 Review

- **Status**: ⏰ **VERY LATE SUBMISSION**
- **Test Score**: **17 / 24** functional (**35 / 42** full suite — 6/7 SearchData, 5/11 Search, 6/6 Listing)
- **Vibe Score**: **5 / 10** (Hybrid AI / beginner code — verbose variable names, empty `if` block, zero test calls at bottom)
- **Similarity Alert**: Unique implementation (max similarity 10.5%).

---

## 1. Code Characteristics
- **Beginner / Hybrid fingerprints**:
  - Empty `if` branch with logic in `else` (L85–87):
    ```javascript
    if (cleanStatus === "unknown" || cleanScore < 0 || isNaN(cleanEpisodes)) {
     
    } else { ... }
    ```
  - Descriptive camelCase variables (`savedFilterCache`, `matchingAnime`, `filterCondition`, `checkSingleValue`, `passesCondition`).
  - Only calls `sanitize(rawAnimeData)` at the top (L106); **zero test calls** for `search` or `summarize` at the bottom!

---

## 2. Why 7 Tests Fail (3 Distinct Bugs)
1. **Bug 1: Exact Number Filter Falls into `{ min, max }` `else` Branch (L159–163)** — *Fails `year: 2022`, `score: 8.93`, `score: 9`*:
   ```javascript
   } else {
     if (animeValue === null) return false;
     if (filterCondition.min !== undefined && animeValue < filterCondition.min) return false;
     if (filterCondition.max !== undefined && animeValue > filterCondition.max) return false;
   }
   ```
   - The `if / else if` chain checks: `typeof filterCondition === "string"`, `Array.isArray(filterCondition)`, `filterCondition.values`, and then dumps **everything else** (including primitive numbers like `year: 2022` or `score: 9`) into the `else` block!
   - Since `(2022).min` is `undefined` and `(2022).max` is `undefined`, **every non-null anime passes!**
2. **Bug 2: Case-Sensitive `.includes()` on `genres` Array (L137–139 & L145–147)** — *Fails 3 case-insensitive genre array/AND/OR tests*:
   ```javascript
   if (Array.isArray(animeValue)) {
     return animeValue.includes(allowedValue);
   }
   ```
   - `["Action", "Fantasy"].includes("action")` is `false` because `.includes()` on an array of strings does strict `===` without `.toLowerCase()`!
3. **Bug 3: Cache Key Ignores `animeList` (L120)**:
   - `let filterKey = JSON.stringify(query.filter || {});`
   - Only passed Listing tests because he had no `search()` calls at the bottom of his file to pre-poison `savedFilterCache["{}"]` on load! If you call `search(clean, {})` and then `search(smallList, {})`, it returns the cached 49-item array!

---

## 3. Sniper Questions for 1-on-1
1. **The Number `else` Fallthrough (L131–163)**: *"Trace what happens in `search` when I filter by `{ filter: { year: 2022 } }`. Which branch of your `if / else if / else` does `2022` enter, and what is `(2022).min`?"*
2. **Case-Sensitivity on `animeValue.includes` (L137–140)**: *"Look at lines 137–140. On line 140 you convert to lowercase, but on line 138 (`animeValue.includes(allowedValue)`) you don't. What happens when `animeValue` is `['Action']` and `allowedValue` is `'action'`?"*
3. **The Empty `if` Block (L85–87)**: *"On line 85 you have an empty `if (...) { } else { ... }`. How can you invert that condition or use `continue` so you don't need an empty `if` block?"*
