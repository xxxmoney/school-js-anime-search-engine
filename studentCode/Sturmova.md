# Šturmová Helena — 1-on-1 Review

- **Status**: ✅ On time
- **Test Score**: **5 / 24** functional (**23 / 42** full suite)
- **Vibe Score**: **6 / 10** (Basic AI scaffold or beginner translation of only the 7 test queries)
- **Similarity Alert**: Shares the 7 bottom test queries with Albrecht/Stratil (`TEST 1 - watching` ... `TEST 7 - Mecha OR Racing`).

---

## 1. Code Diagnosis (Built Only for Her 7 Bottom Tests)
Look at lines 253–297: she wrote 7 test calls (`TEST 1` to `TEST 7`), and inside `search` (L114–175) she **only implemented the exact 4 filter types used in those 7 tests**:
- `filter.status` (string or array)
- `filter.score` (`.min` and `.max` only)
- `filter.year` (exact match `===` only)
- `filter.genres` (string exact match, or `{ type: "AND" | "OR", values }` exact match)
- **Completely missing**: `filter.title`, `filter.episodes`, `filter.id`, array `filter.genres`, exact `filter.score`, case-insensitive/substring matching!

---

## 2. Why 19 / 24 Functional Tests Fail
1. **Wrong Pagination Property Path (`query.page` / `query.limit` instead of `query.listing`) (L191–192)**:
   ```javascript
   const page = query.page || 1;
   const limit = query.limit || 5;
   ```
   - She reads `query.page` and `query.limit` at the top level instead of `query.listing.page` and `query.listing.limit`, and defaults `limit` to **5**!
   - Result: Whenever a test passes `{ listing: { limit: 100, page: 1 } }`, her code ignores `query.listing` and truncates every result to 5 items! That's why `Status watching` returned 5 items (`[3, 10, 13, 32, 45]`) instead of 6 (`46` was cut off!).
2. **`summarize(list, query = {})` Completely Ignores `query`! (L218–249)**:
   - Accepts `query = {}` in parameters, never uses it — always summarizes the entire unfiltered `list`.
3. **`sanitize` keeps ID 50 (`Corrupted Entry`) (L57–89)**:
   - Uses `.map()` without `.filter()`, keeping ID 50 with `null` fields and `status: "unknown"`.

---

## 3. Sniper Questions for 1-on-1
1. **The Pagination Bug (L191–192)**: *"In `TEST 1` on line 253, there are 6 anime with status `'watching'`, and your own code passes `limit: 50`. Look at the assignment specification for `query`: where should `limit` and `page` be located inside `query`?"*
2. **Unused `query` in `summarize` (L218)**: *"Look at `function summarize(list, query = {})` on line 218. Where is `query` used inside that function?"*
   - *(Answer: Nowhere! It completely ignores the filter.)*
3. **Adding `title` Filter Live (L114)**: *"Your `search` function doesn't filter by `title` at all. Where and how would you add case-insensitive `title` substring filtering right now?"*
