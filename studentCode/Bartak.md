# Barták Tomáš — 1-on-1 Review

- **Status**: ⏰ **LATE SUBMISSION**
- **Test Score**: **16 / 24** functional (**34 / 42** full suite)
- **Vibe Score**: **9 / 10** (Heavy AI / senior-level JS golf tricks)
- **Similarity Alert**: 🔗 **Shares test harness & cache bug with Ryšánek (`Rysanek.js`), and `toNumber` + substring bug with Hrubý (`Hruby.js`)**

---

## 1. Vibe Code Fingerprints (Red Flags)
- **Line 84–85 (`[].concat` normalization trick)**:
  ```javascript
  const values = Array.isArray(condition) ? condition : [].concat(condition.values || condition);
  const fieldValues = [].concat(fieldValue);
  ```
  Classic senior/LLM one-liner to coerce primitives or arrays into flat arrays. Almost zero chance a high school student writes `[].concat(condition.values || condition)` organically.
- **Line 200 (Console.debug monkey-patching in tests)**:
  ```javascript
  const logged = [];
  console.debug = text => logged.push(text);
  ```
  Intercepting `console.debug` to unit-test cache HIT/MISS is pure LLM test generation.

---

## 2. Why 8 Tests Fail (2 Critical Bugs)

1. **Bug 1: Cache Poisoning across different lists (L96)** — *Fails all 6 Listing tests (0/6)*:
   ```javascript
   function filterList(list, filter = {}) {
       const key = JSON.stringify(filter);
       if (cache[key]) return cache[key];
   ```
   - `key` only hashes `filter`, completely ignoring `list`!
   - When the script loads, line 165 runs `summarize(animeList)` with `filter = {}`, caching all **49 items** under `cache["{}"]`.
   - Later, when `testSearchListing` passes an 8-item `testList` with no filter (`{ listing: { limit: 2, page: 1 } }`), `filter` is `{}` $\to$ cache HIT $\to$ returns `[1, 2]` from the 49-item global dataset instead of `[24, 25]` from `testList`!
2. **Bug 2: Numbers compared as substrings (L87)** — *Fails 2 Score tests*:
   ```javascript
   String(one).toLowerCase().includes(String(wanted).toLowerCase())
   ```
   - Converts numbers to strings and checks `.includes()`!
   - Searching `{ score: 9 }` matches `8.93` and `9.32` because `"8.93".includes("9")` is `true`!

---

## 3. Sniper Questions for 1-on-1
1. **The `[].concat` One-Liner (L84)**: *"Explain line 84 step by step: `[].concat(condition.values || condition)`. What does `[].concat(5)` return vs `[].concat([5, 6])`?"*
2. **The Score=9 Bug (L87)**: *"If I search for `{ filter: { score: 9 } }`, why does your code return anime with score `8.93`?"*
3. **The Cache Bug (L96)**: *"Look at `filterList(list, filter)` on line 95. If I call `search(listA, {})` and then `search(listB, {})` with a completely different array `listB`, what does your function return and why?"*
