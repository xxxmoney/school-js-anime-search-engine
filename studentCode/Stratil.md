# Stratil Vladimír — 1-on-1 Review

- **Status**: ⏰ **LATE SUBMISSION**
- **Test Score**: **18 / 24** functional (**36 / 42** full suite)
- **Vibe Score**: **6 / 10** (Cloned code + mechanical `let` $\to$ `const` swap)
- **Similarity Alert**: 🚨 **99% CLONE OF ALBRECHT MATYÁŠ (`Albrecht.js`)**

---

## 1. The Clone Evidence (Stratil vs Albrecht)
- Submitted **late**, yet the code is a 99% line-for-line copy of `Albrecht.js`:
  - Identical structure, function names (`matchesValue`, `showIds`), variable names, loop counters, and 11 bottom tests.
  - **Cosmetic edit**: Replaced every `let` in Albrecht's file with `const`, and deleted lines 80–82 (`if (status === "unknown") status = "plan to watch"`).

---

## 2. Why 6 Tests Fail (Exact Same Bug as Albrecht)
- **`matchesValue(value, wanted)` (L98–109)** uses `===` instead of case-insensitive `.includes()`:
  ```javascript
  function matchesValue(value, wanted) {
      if (Array.isArray(value)) {
          for (let i = 0; i < value.length; i++) {
              if (value[i] === wanted) return true;
          }
          return false;
      }
      return value === wanted;
  }
  ```
- Fails all 6 substring / case-insensitive tests (`title: "s"`, `title: "spirited away"`, `genres: "sci"`, `genres: ["action", "fantasy"]`).

---

## 3. Sniper Questions for 1-on-1
1. **The Clone Confrontation**: *"Your file is 99% identical to Albrecht's, except every `let` was changed to `const` and submitted late. Walk me through how you wrote this."*
2. **The AND Counter Logic (L143–157)**: *"Look at lines 143–157 where you handle `wanted.values`. Instead of `.every()` or `.some()`, it counts matches with `count++`. What happens if `wanted.values` has duplicate items like `['Action', 'Action']` with `type: 'AND'`?"*
   - *(Answer: `count` reaches 2 even if anime only has `'Action'`, passing falsely!)*
3. **Live Fix Test**: *"Fix `matchesValue` right now so `{ title: 'naruto' }` matches `'Naruto: Shippuden'` case-insensitively."*
