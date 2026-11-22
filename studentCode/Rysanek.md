# Ryšánek Daniel — 1-on-1 Review

- **Status**: ✅ On time
- **Test Score**: **14 / 24** functional (**32 / 42** full suite)
- **Vibe Score**: **8 / 10** (Compact AI-style filter + unit test block)
- **Similarity Alert**: 🔗 **20.8% similarity with Barták (`Bartak.js`)** — identical test output format (`"OK    "`, `"CHYBA "`) and identical `cache[JSON.stringify(filter)]` bug.

---

## 1. Vibe Code Fingerprints
- **Compact nested ternary in `filterList` (L105–108)**:
  ```javascript
  const values = Array.isArray(value) ? value : [value];
  const texts = Array.isArray(cond) ? cond : typeof cond === "string" ? [cond] : cond.values;
  const hasText = (t) => values.some((v) => v.toLowerCase().includes(t.toLowerCase()));
  const ok = cond.type === "AND" ? texts.every(hasText) : texts.some(hasText);
  ```
- **Bottom unit test runner (L183–214)**: Almost identical test cases and `"OK    "` / `"CHYBA "` formatting to `Bartak.js`.

---

## 2. Why 10 Tests Fail (2 Major Bugs)

1. **Bug 1: Exact Number / Array Number Filter Completely Missing (L99–103)** — *Fails 4 tests*:
   ```javascript
   if (typeof value === "number" || value === null) {
     if (value === null) return false;
     if (cond.min !== undefined && value < cond.min) return false;
     if (cond.max !== undefined && value > cond.max) return false;
   }
   ```
   - Look closely: if `value` is a number (like `year: 2022` or `score: 8.93`) and `cond` is a number (`year: 2022` or `score: 9`), `cond.min` is `undefined` and `cond.max` is `undefined` $\to$ **neither `if` triggers, so it ALWAYS returns `true`!**
   - Searching `{ year: 2022 }` or `{ score: 9 }` returns **every single anime** that has a non-null score/year!
2. **Bug 2: Cache Key Ignores `list` (L87)** — *Fails all 6 Listing tests (0/6)*:
   - `const key = JSON.stringify(filter);`
   - Self-tests at bottom call `search(clean)` with empty filter `{}` $\to$ caches all 49 items under `cache["{}"]`. Any subsequent call with `{}` on a different `list` returns the cached 49 items!

---

## 3. Sniper Questions for 1-on-1
1. **The Number Filter Blindspot (L99–103)**: *"Walk me through lines 99–103. What happens when I filter by `{ year: 2022 }`? What is `cond.min` and `cond.max` when `cond` is `2022`?"*
   - *(Watch him realize `2022.min` is `undefined`, so the filter does nothing and passes every anime!)*
2. **The Nested Ternary (L105)**: *"Explain line 105: what happens if `cond` is `{ min: 5 }` on a string field, or if `cond` is a number on a string field?"*
3. **Cache Reference Test (L208)**: *"On line 208 you wrote `test('cache vrací stejný výsledek', filterList(...) === filterList(...))`. Why does `===` return `true` for two arrays here when `[1] === [1]` is `false` in JavaScript?"*
   - *(Great test of whether he understands object reference equality vs value equality.)*
