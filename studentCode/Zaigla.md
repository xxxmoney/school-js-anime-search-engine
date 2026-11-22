# Zaigla (Zavadil Štěpán) — 1-on-1 Review

- **Status**: ✅ On time (Submitted under folder/nickname `10_Zaigla`)
- **Test Score**: **24 / 24** functional (**42 / 42** full suite)
- **Vibe Score**: **8 / 10** (Ultra-concise, idiomatic JS, 111 lines of logic)
- **Similarity Alert**: Unique structure (`rawAnimeData` placed at bottom of file instead of top).

---

## 1. Vibe Code Fingerprints
- **`cleanNumber(value, min, max = Infinity)` (L3–9)**:
  ```javascript
  function cleanNumber(value, min, max = Infinity) {
    if (value === null || value === "") return null;
    const number = Number(value);
    if (!Number.isFinite(number)) return null;
    if (number < min || number > max) return null;
    return number;
  }
  ```
  Using default parameter `max = Infinity` with `Number.isFinite(number)` is textbook senior/AI helper design.
- **Null-safe sort comparator (L67–69)**:
  ```javascript
  if (first === second) return 0;
  if (first === null) return 1;
  if (second === null) return -1;
  ```
  Explicitly pushing `null` values to the end of sorted results regardless of sort direction.

---

## 2. Strengths & Subtle Flaws
- **Strengths**: Passes **24 / 24** functional tests. Very clean separation between `hasValue(value, wanted)` and `matches(value, rule)`.
- **Flaws / Missing**:
  1. **No Caching**: Did not implement query caching.
  2. **`sanitize` keeps ID 50 (`Corrupted Entry`) with `null` fields (L11–21)**:
     `sanitize` uses `.map()` without `.filter()`, so ID 50 stays in `animeList` as `{ id: 50, title: "Corrupted Entry", episodes: null, score: null, status: "unknown", genres: [], year: null }`. It only avoids polluting test results because `status: "unknown"` doesn't match valid status filters and `Number.isFinite(null)` is `false` in range checks!
  3. **Sort string check hardcoded to `"title"` (L71)**:
     `if (sort.by === "title") order = first.localeCompare(second);` — if someone sorts by `status`, it tries `first - second` $\to$ `NaN`.

---

## 3. Sniper Questions for 1-on-1
1. **`Infinity` & `Number.isFinite` (L3–6)**: *"On line 3 you set `max = Infinity` and on line 6 you check `Number.isFinite(number)`. What is the difference between `isNaN()` and `Number.isFinite()`?"*
2. **Corrupted Entry Survival (L11–21)**: *"How many items does `sanitize(rawAnimeData)` return in your code? Does it remove record #50 (`Corrupted Entry`)?"*
   - *(Watch if he knows `.map()` always returns the exact same array length: 50!)*
3. **Null Sorting (L68–74)**: *"Look at lines 68–74 in your sort function. If `first` is `null` and `sort.order` is `'desc'`, does `null` end up at the beginning or the end of the array? Why?"*
   - *(Answer: Line 68 returns `1` early before line 73 `if (sort.order === 'desc') return -order`, so `null` always stays at the end!)*
