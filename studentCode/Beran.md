# Beran Rostislav — 1-on-1 Review

- **Status**: ✅ On time
- **Test Score**: **6 / 24** functional (**24 / 42** full suite — only Listing passes)
- **Vibe Score**: **3 / 10** (Mostly handwritten beginner code with funny hardcoding)
- **Similarity Alert**: Unique implementation.

---

## 1. Why Vibe Score is Low (Authentic Beginner Moves)
- **Hardcoded `"Corrupted Entry"` check in `sanitize` (L75–76)**:
  ```javascript
  item.title = item.title.trim();
  if (item.title == "Corrupted Entry")
      continue;
  ```
  Instead of general validation, he literally checked if the title is `"Corrupted Entry"`!
- **Last 10 Years stat in `summarize` (L220–222)**:
  Creative custom stat (`new Date().getFullYear() - 10` + `filtered.find(...)`).

---

## 2. Why 18 / 24 Functional Tests Fail (1 Huge Structural Mistake)
1. **Forgot `query.filter` wrapper! (L111–149)** — *Causes 0/7 in `testSearchData` and 0/11 in `testSearch`*:
   - Look at `search(list, query = {})` on lines 111–149:
     ```javascript
     if (query.id && item.id !== query.id) return false;
     if (query.title && !item.title.includes(query.title)) return false;
     if (query.status) { ... }
     ```
   - He reads `query.status`, `query.title`, `query.genres`, `query.score` **directly off `query`** instead of `query.filter`!
   - When our test suite passes `{ filter: { status: "watching" } }`, `query.status` is `undefined` $\to$ his filter does nothing and returns all 48 anime every single time!
2. **Other bugs inside filter even if `query.filter` were unwrapped**:
   - `item.title.includes(query.title)` is case-sensitive (L113).
   - `query.score`, `query.episodes`, `query.year` only check `.min` and `.max` (exact numbers like `year: 2022` or `score: 8.93` do nothing).
   - `query.genres` assumes `query.genres.values` exists (crashes or fails on `genres: "Racing"` or `genres: ["Action"]`).
3. **Cache Poisoning (L105)**:
   - `const cacheKey = JSON.stringify(query);` — ignores `list`.

---

## 3. Sniper Questions for 1-on-1
1. **The Missing `query.filter` Wrapper (L111 & L190)**: *"Look at your call on line 190 vs the assignment PDF. Why did you write `{ status: 'completed' }` directly inside `query` instead of `{ filter: { status: 'completed' } }`?"*
2. **The `"Corrupted Entry"` Hardcode (L75)**: *"On line 75 you wrote `if (item.title == 'Corrupted Entry') continue;`. What if the server sends a corrupted anime named `' Bad Data '` tomorrow?"*
3. **Exact Number Filter (L146–148)**: *"Look at lines 146–148: `if (query.year) { if (query.year.min ... || query.year.max ...) }`. What happens if someone searches for an exact year like `{ year: 2022 }`?"*
