# Figallová Anna — 1-on-1 Review

- **Status**: ✅ On time
- **Test Score**: **12 / 24** functional (**30 / 42** full suite)
- **Vibe Score**: **10 / 10** 🚨 **SMOKING GUN AI COPY-PASTE**
- **Similarity Alert**: Unique prompt, directly pasted from **Google NotebookLM / Gemini** with PDF upload.

---

## 1. 🚨 The Smoking Gun Evidence (`[cite: X]` tags)
She uploaded `assignment.pdf` to NotebookLM or Gemini and copy-pasted the response without even reading the comments. Literal RAG citation tags are left in the code:
- **Line 104**: `// Filtr podle názvu (case-insensitive)[cite: 4]`
- **Line 111**: `// Filtr podle statusu (implicitní OR - stačí jeden)[cite: 4]`
- **Line 116**: `// Filtr pro minimální a maximální skóre[cite: 4]`
- **Line 122**: `// Filtr pro minimální a maximální počet epizod[cite: 4]`
- **Line 128**: `// Filtr podle žánrů s logikou AND / OR[cite: 4]`
- **Line 151**: `let vlastnost = query.sort.by;   // např. "score", "year"[cite: 4]`
- **Line 162**: `// Nastavení výchozích hodnot, pokud je uživatel nezadá[cite: 4, 5]`
- **Line 187**: `* @returns {Object} Objekt se statistikami z 5 různých vlastností[cite: 3]`

---

## 2. Why 12 Tests Fail
1. **`sanitize` does not filter out corrupted entries AND mutates input objects (L58–87)**:
   - Doesn't remove ID 50 (`Corrupted Entry`).
   - Uses unary plus `+item.episodes` $\to$ `+"invalid"` becomes `NaN`, and leaves `id: "5"` as a string!
2. **Hardcoded filter properties (L101–147)**:
   - AI only implemented the exact example fields shown in the PDF snippet (`title`, `status`, `score.{min,max}`, `episodes.{min,max}`, `genres.{type,values}`).
   - Missing: `year`, `id`, primitive `genres: "Racing"`, array `genres: ["Action", "Drama"]`, exact `score: 8.93`, case-insensitive genres.
3. **No caching implemented**.

---

## 3. Sniper Questions for 1-on-1
1. **The `[cite: 4]` Question (L104)**: *"Open line 104. What does `[cite: 4]` mean at the end of your comment?"*
   - *(Instant checkmate. No need to argue — pivot to: "Using AI to learn is fine, pasting without reading or testing is not. Let's see what you actually understand.")*
2. **Unary Plus Operator (L71)**: *"On line 71 you wrote `item.episodes = +item.episodes`. What does that `+` sign do, and what happens when `item.episodes` is `'invalid'` in record 50?"*
3. **Missing Filter Fields (L101)**: *"Why does `search(list, { filter: { genres: 'Racing' } })` return all 50 anime instead of 3?"*
