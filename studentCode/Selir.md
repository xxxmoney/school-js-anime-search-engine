# Šelíř Václav — 1-on-1 Review

- **Status**: ✅ On time
- **Test Score**: **22 / 24** functional (**40 / 42** full suite)
- **Vibe Score**: **7 / 10** (Clean helper separation, clever/buggy `String(value)` shortcut)
- **Similarity Alert**: Independent implementation; bottom test cases (L235–254) match the 7 `testSearchData` queries.

---

## 1. Code Highlights & Vibe Fingerprints
- **Clean `normalize(raw)` + `isValid(anime)` split in `sanitize` (L56–127)**:
  - Well-structured validation using `Number.isFinite()`.
- **Clever/Lazy Array & Primitive Stringification Trick in `search` (L138–139)**:
  ```javascript
  const value = anime[prop];
  const condition = filter[prop];
  const text = String(value).toLowerCase();
  const has = wanted => text.includes(String(wanted).toLowerCase());
  ```
  - Instead of checking `Array.isArray(value)` for `genres: ["Action", "Fantasy"]`, he converts `value` to a string with `String(value)` $\to$ `"action,fantasy"` and runs `.includes()` on the comma-joined string!

---

## 2. Why 2 Tests Fail (And Why Line 138 Is a Trap)
1. **Number Substring Bug (L138–139)** — *Fails `Score specific 9` and `Score array [9]`*:
   - Because `text = String(value).toLowerCase()`, when `score` is `8.93` and `condition` is `9`, `"8.93".includes("9")` is `true`!
   - Also: if you filter `{ episodes: 1 }`, it matches `10`, `12`, `13`, `21`, `31`, `1100` because all of them contain the digit `"1"`!
2. **No Caching**: Did not implement query cache.
3. **`isValid` drops ID 22 (`Unknown Anime Project`) (L95)**:
   - Requires `anime.episodes > 0`, dropping `plan to watch` anime with `episodes: null`.

---

## 3. Sniper Questions for 1-on-1
1. **The `String(value)` Trick (L138)**: *"On line 138 you wrote `const text = String(value).toLowerCase()`. When `value` is an array like `['Action', 'Fantasy']`, what does `String(value)` produce?"*
   - *(Expected: `"action,fantasy"`.)*
2. **The Digit Substring Trap (L139)**: *"Because you use `text.includes(...)` on every field, what happens when I search `{ filter: { episodes: 1 } }` or `{ filter: { score: 9 } }`?"*
   - *(Expected: `episodes: 1` matches `12`, `1100`, etc., and `score: 9` matches `8.93`! Ask him how to fix it.)*
3. **Sort Order Reversal (L154–160)**: *"On line 160 you wrote `if (sort.order !== 'asc') found.reverse()`. What happens if the user passes `{ sort: { by: 'score' } }` without specifying `order`?"*
   - *(Answer: `undefined !== 'asc'` is `true`, so his default sort order is descending!)*
