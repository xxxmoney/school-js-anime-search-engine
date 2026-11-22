# Rozmarýn Vít — 1-on-1 Review

- **Status**: ✅ On time
- **Test Score**: **24 / 24** functional (**42 / 42** full suite)
- **Vibe Score**: **5 / 10** (Looks mostly handwritten or heavily reworked imperative code)
- **Similarity Alert**: Unique architecture (`filterData` filters field-by-field in outer loop, creating a new `next` array each pass).

---

## 1. Code Architecture (Why Vibe Score is Moderate/Low)
- Unlike typical LLM solutions that do `list.filter(anime => Object.keys(filter).every(...))`, Rozmarýn inverted the loops in `filterData` (L123–175):
  - Outer loop iterates `for (const field in filter)`.
  - Builds `const next = []` for each field and reassigns `result = next`.
  - Unifies primitive, array, and `{ type, values }` into a single `wanted` array with `let mode = "OR"` and counts matches with nested `for (const term of wanted)` + `for (const item of values)`.
- Very procedural, thoughtful logic.

---

## 2. Strengths & Missing Requirements
- **Strengths**:
  - Passes **24 / 24** functional tests!
  - Handles `episodes: null` and `score: null` properly in `sanitize` (keeps ID 22 `Unknown Anime Project`, rejects ID 50 `Corrupted Entry`).
  - Handles string-to-number coercion in filter (L159: `if (typeof item === "number" && typeof term === "string") found = item === Number(term)`).
- **Missing / Minor Bug**:
  1. **No Caching**: Did not implement query cache.
  2. **Empty title trap in his own test query (L99)**:
     At line 99 he tested `title: ""` — which passes only because `"anything".includes("")` is `true` in JS.

---

## 3. Sniper Questions for 1-on-1
1. **Unified Mode Trick (L139–146)**: *"In `filterData` on lines 139–146, how did you combine single value filters, array filters, and `{ type, values }` filters into one loop? Walk me through how `wanted` and `mode` work."*
2. **Inner Loop `break` (L164)**: *"On line 164 inside `for (const item of values)`, you have a `break;`. Why is that `break` necessary? What bug would happen if you deleted `break` when searching `{ genres: 'a' }` on an anime with genres `['Action', 'Drama', 'Fantasy']`?"*
   - *(Answer: All 3 genres contain `'a'`, so `count` would increment 3 times for a single search term! If he answers this, he 100% understands his code.)*
3. **Null Handling in `sanitize` (L70–82)**: *"Why did you allow `episodes` and `score` to be `null` in `sanitize`, while requiring `year` and `id` to be positive integers?"*
