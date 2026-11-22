# Doležal Filip — 1-on-1 Review

- **Status**: ⏰ **VERY LATE SUBMISSION**
- **Test Score**: **18 / 24** functional (**36 / 42** full suite — 7/7 SearchData, 11/11 Search, 0/6 Listing)
- **Vibe Score**: **8 / 10** (Polished AI/hybrid blend of Šelíř + Barták/Ryšánek patterns)
- **Similarity Alert**: 🔗 **22.6% similarity with `Selir.js`**, **18.5% with `Rysanek.js`**, **16.4% with `Bartak.js`**

---

## 1. Forensic Connection (The "Late Synthesis" of Šelíř + Barták/Ryšánek)
Doležal's code looks like a direct evolution/blend of **Šelíř** and **Barták / Ryšánek**:
1. **From Šelíř (`Selir.js`)**:
   - Uses the exact same `String(value).toLowerCase().includes(String(wanted).toLowerCase())` trick to handle both strings and `genres` arrays without `Array.isArray(value)` (L102–105), **except** he patched Šelíř's number-substring bug by adding `if (typeof value === "number") return value === Number(wanted);` on L103!
   - Bottom test format (`console.log("status dropped:", ...); console.log("čekám: [5, 12, 34, 37, 43]");`) is identical to Šelíř's `čekám: [...]` format (L224–258).
2. **From Barták / Ryšánek (`Bartak.js`, `Rysanek.js`)**:
   - Has the **exact same `cache[JSON.stringify(filter)]` bug** (L126) that ignores `list`.
   - Uses `-Infinity` / `Infinity` range defaults (`condition.min ?? -Infinity`, L116–117) and `[...list].sort(...)` (L143) just like `Bartak.js`.

---

## 2. Why 6 Tests Fail (1 Critical Bug)
- **Cache Poisoning across different lists (L126)** — *Fails all 6 Listing tests (0/6)*:
  ```javascript
  function findMatching(list, filter) {
    const key = JSON.stringify(filter);
    if (cache[key] === undefined) {
      cache[key] = list.filter(...);
    }
    return cache[key];
  }
  ```
  - `key` only hashes `filter`, completely ignoring `list`!
  - On load, line 254 runs `search(animeData)` with no filter (`{}`), caching all 48 items from `animeData` under `cache["{}"]`.
  - When `testSearchListing` passes the 8-item `smallList` with `{ listing: { limit: 2, page: 1 } }`, `filter` is `{}` $\to$ cache HIT $\to$ returns `[1, 2]` from the 48-item global dataset instead of `[24, 25]` from `smallList`!

---

## 3. Sniper Questions for 1-on-1
1. **The Array-to-String Trick (L102–105)**: *"In `has(value, wanted)`, you never check `Array.isArray(value)`. How does `String(value).toLowerCase().includes(...)` work when `value` is `['Action', 'Fantasy']`? What does `String(['Action', 'Fantasy'])` evaluate to?"*
   - *(Notice how identical this trick is to Šelíř's L140!)*
2. **The Nullish Coalescing `?? -Infinity` (L116–117)**: *"Explain line 116: `const min = condition.min ?? -Infinity`. What does `??` do, and why `-Infinity`?"*
3. **The Cache Poisoning Bug (L126)**: *"Look at `findMatching(list, filter)` on line 125. If I call `search(listA, {})` and then `search(listB, {})` with a different array `listB`, why does it return items from `listA`?"*
