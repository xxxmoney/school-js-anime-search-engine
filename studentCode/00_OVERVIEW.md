# Overview — Exercise 10 (1-on-1 Battle Plan & Cheatsheet)

## 1. Recommended 1-on-1 Order (Psychological Flow)

> **Why this order works**:
> 1. **Start with Cebula (2 mins)**: Publicly/visibly reward the one guy who asked for help and pair-coded. Sets positive tone.
> 2. **Hit the Smoking Gun & Clone Pair immediately while energy is high**: Figallová (`[cite: 4]`), then Albrecht + Stratil back-to-back (or together!) so they have zero time to warn each other on Discord.
> 3. **Grill the High-Vibe / Shared-Harness group**: Barták, Ryšánek, Fiala, Zaigla, Šelíř.
> 4. **Finish with the Handwritten / Structural Bug group**: Rozmarýn, Hrubý, Beran, Šturmová (coaching mode rather than grilling).

| Order | Student | Phase | Status | Score (24) | Vibe | Target Tag in Code / Strategy |
|---|---|---|---|---|---|---|
| **#1** | **Cebula Daniel** | ⭐ **Reward** | ✅ On time | **24 / 24** | 1/10 | Hand him `1` + ask easy `[EXPLAIN - GIMME]` on L152 (`string - string`) for second `1`. |
| **#2** | **Figallová Anna** | 🚨 **Smoking Gun** | ✅ On time | **12 / 24** | 10/10 | Show L104 `// ...[cite: 4]`. Ask what `[cite: 4]` means, then test `+item.episodes` on L71. |
| **#3** | **Albrecht Matyáš** | 🚨 **Clone Pair A** | ✅ On time | **18 / 24** | 6/10 | Call right before Stratil. Ask who wrote it & why `matchesValue` uses `===` (L103). |
| **#4** | **Stratil Vladimír** | 🚨 **Clone Pair B** | ⏰ **LATE** | **18 / 24** | 6/10 | Confront with 99% diff vs Albrecht (`let` $\to$ `const` swap). Ask to fix `matchesValue` live. |
| **#5** | **Barták Tomáš** | 🔥 **Vibe Grill** | ⏰ **LATE** | **16 / 24** | 9/10 | Grill on L87 `[].concat(condition.values \|\| condition)` and L100 cache bug (`key` ignores `list`). |
| **#6** | **Ryšánek Daniel** | 🔥 **Vibe Grill** | ✅ On time | **14 / 24** | 8/10 | Same test format & cache bug as Barták. Grill on L103 number filter bug (`2022.min` is `undefined`). |
| **#7** | **Fiala Dominik** | 🔥 **Vibe Grill** | ⏰ **LATE** | **24 / 24** | 9/10 | Passes 24/24 (no cache). Grill on L85 recursion, L93 `Object.entries` destructuring, L155 `...scores`. |
| **#8** | **Zaigla (Zavadil)** | 🔥 **Vibe Grill** | ✅ On time | **24 / 24** | 8/10 | Passes 24/24 (no cache). Grill on L5 `max = Infinity`, L13 `.map()` keeping ID 50, L66 `null` sort. |
| **#9** | **Šelíř Václav** | 🔥 **Vibe Grill** | ✅ On time | **22 / 24** | 7/10 | Grill on L141 `String(value).toLowerCase()` array-to-string trick & why `score: 9` matches `8.93`. |
| **#10** | **Rozmarýn Vít** | 🛠️ **Solid Code** | ✅ On time | **24 / 24** | 5/10 | Passes 24/24 (no cache). Ask about L139 `wanted`/`mode` unification & L163 inner `break;`. |
| **#11** | **Hrubý Maxmilián** | 🛠️ **Honest Effort** | ✅ On time | **22 / 24** | 4/10 | Praise manual Bubble Sort (L177)! Ask why `score: 9` matches `8.93` on L101. |
| **#12** | **Beran Rostislav** | 🩹 **Bug Coaching** | ✅ On time | **6 / 24** | 3/10 | Show L76 hardcoded `"Corrupted Entry"` & L113 missing `query.filter` wrapper. |
| **#13** | **Šturmová Helena** | 🩹 **Bug Coaching** | ✅ On time | **5 / 24** | 6/10 | Show L190 `query.page` vs `query.listing.page` & L217 unused `query` in `summarize`. |

---

## 2. Inline Code Markers Added to Every Student `.js` File

Every student file in `data/students/` now has searchable inline markers right above the suspect lines:
- `// [EXPLAIN]` — Exact question to ask the student while pointing at that line.
- `// [VIBE]` — AI/LLM construct or copy-paste artifact (`[cite: 4]`, `[].concat`, `Object.entries`).
- `// [BUG]` — Exact explanation of why tests fail on that block.
- `// [CLONE]` — Exact diff notes between Albrecht and Stratil.

> **Tip in IDE**: Press `Ctrl+F` and type `[EXPLAIN]` or `[BUG]` or `[VIBE]` when you open a student's `.js` file tomorrow — jumps straight to every talking point!

---

## 3. Did Not Submit (0 / F)
- ❌ **Doležal Filip** — Missing
- ❌ **Lang Matthew** — Missing
- ❌ **Milota Adam** — Missing
- 🚫 *Utevskis Natans* — Left class (crossed out)
