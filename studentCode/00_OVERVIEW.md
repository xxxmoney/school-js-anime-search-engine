# Overview — Exercise 10 (1-on-1 Battle Plan & Cheatsheet)

## 1. Recommended 1-on-1 Order (Psychological Flow)

> **Why this order works**:
> 1. **Start with Cebula (2 mins)**: Publicly/visibly reward the one guy who asked for help and pair-coded. Sets positive tone.
> 2. **Hit the Smoking Gun & Clone Pair immediately while energy is high**: Figallová (`[cite: 4]`), then Albrecht + Stratil back-to-back (or together!) so they have zero time to warn each other on Discord.
> 3. **Grill the High-Vibe / Shared-Pattern group**: Barták, Ryšánek, Doležal, Šelíř, Fiala, Zaigla.
>    - *Note*: **Doležal** (very late) is a direct synthesis of **Šelíř** (`String(value)` array trick + `čekám:` tests) and **Barták/Ryšánek** (`cache[JSON.stringify(filter)]` bug + `-Infinity/Infinity`). Calling Barták $\to$ Ryšánek $\to$ Doležal $\to$ Šelíř in a row exposes the whole chain!
> 4. **Finish with the Handwritten / Structural Bug group**: Rozmarýn, Hrubý, Milota, Beran, Šturmová (coaching mode rather than grilling).

| Order | Student | Phase | Status | Score (24) | Vibe | Target Tag in Code / Strategy |
|---|---|---|---|---|---|---|
| **#1** | **Cebula Daniel** | ⭐ **Reward** | ✅ On time | **24 / 24** | 1/10 | Hand him `1` + ask easy `[EXPLAIN]` on L152 (`string - string`) for second `1`. |
| **#2** | **Figallová Anna** | 🚨 **Smoking Gun** | ✅ On time | **12 / 24** | 10/10 | Show L102 `// ...[cite: 4]`. Ask what `[cite: 4]` means, then test `+item.episodes` on L70. |
| **#3** | **Albrecht Matyáš** | 🚨 **Clone Pair A** | ✅ On time | **18 / 24** | 6/10 | Call right before Stratil. Ask who wrote it & why `matchesValue` uses `===` (L103). |
| **#4** | **Stratil Vladimír** | 🚨 **Clone Pair B** | ⏰ **LATE** | **18 / 24** | 6/10 | Confront with 99% diff vs Albrecht (`let` $\to$ `const` swap). Ask to fix `matchesValue` live. |
| **#5** | **Barták Tomáš** | 🔥 **Vibe Grill** | ⏰ **LATE** | **16 / 24** | 9/10 | Grill on L85 `[].concat(condition.values \|\| condition)` and L97 cache bug (`key` ignores `list`). |
| **#6** | **Ryšánek Daniel** | 🔥 **Vibe Grill** | ✅ On time | **14 / 24** | 8/10 | Same test format & cache bug as Barták. Grill on L99 number filter bug (`2022.min` is `undefined`). |
| **#7** | **Doležal Filip** | 🔥 **Vibe Grill** | ⏰ **VERY LATE** | **18 / 24** | 8/10 | Blend of Šelíř + Barták! Grill on L101 `String(value)` array trick, L115 `?? -Infinity`, L125 cache bug (`key` ignores `list`). |
| **#8** | **Šelíř Václav** | 🔥 **Vibe Grill** | ✅ On time | **22 / 24** | 7/10 | Grill on L140 `String(value).toLowerCase()` array-to-string trick & why `score: 9` matches `8.93`. |
| **#9** | **Fiala Dominik** | 🔥 **Vibe Grill** | ⏰ **LATE** | **24 / 24** | 9/10 | Passes 24/24 (no cache). Grill on L85 recursion, L93 `Object.entries` destructuring, L156 `...scores`. |
| **#10** | **Zaigla (Zavadil)** | 🔥 **Vibe Grill** | ✅ On time | **24 / 24** | 8/10 | Passes 24/24 (no cache). Grill on L4 `max = Infinity`, L13 `.map()` keeping ID 50, L68 `null` sort. |
| **#11** | **Rozmarýn Vít** | 🛠️ **Solid Code** | ✅ On time | **24 / 24** | 5/10 | Passes 24/24 (no cache). Ask about L140 `wanted`/`mode` unification & L163 inner `break;`. |
| **#12** | **Hrubý Maxmilián** | 🛠️ **Honest Effort** | ✅ On time | **22 / 24** | 4/10 | Praise manual Bubble Sort (L177)! Ask why `score: 9` matches `8.93` on L100. |
| **#13** | **Milota Adam** | 🩹 **Bug Coaching** | ⏰ **VERY LATE** | **17 / 24** | 5/10 | Show L85 empty `if` block, L139 case-sensitive `animeValue.includes()`, & L161 exact number falling into `{min, max}` `else` branch. |
| **#14** | **Beran Rostislav** | 🩹 **Bug Coaching** | ✅ On time | **6 / 24** | 3/10 | Show L76 hardcoded `"Corrupted Entry"` & L109 missing `query.filter` wrapper. |
| **#15** | **Šturmová Helena** | 🩹 **Bug Coaching** | ✅ On time | **5 / 24** | 6/10 | Show L190 `query.page` vs `query.listing.page` & L217 unused `query` in `summarize`. |

---

## 2. Quick Workflow per Student

1. Open `studentCode/<Student>.md` for cheat sheet.
2. Run `node studentCode/<Student>.test.mjs` to display their passing & failing bug cases live.
3. Open `studentCode/<Student>.js` and `Ctrl+F` for `[EXPLAIN]`, `[BUG]`, `[VIBE]`, or `[CLONE]`.

---

## 3. Did Not Submit (0 / F)
- ❌ **Lang Matthew** — Only student who did not submit at all!
- 🚫 *Utevskis Natans* — Left class (crossed out)
