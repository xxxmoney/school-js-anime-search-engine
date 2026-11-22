const rawAnimeData = [
  { id: 1, title: "  Attack on Titan  ", episodes: 87, score: 9.0, status: "completed", genres: ["Action", "Fantasy"], year: 2013 },
  { id: 2, title: "Death Note", episodes: "37", score: 8.62, status: "COMPLETED", genres: ["Mystery", "Psychological"], year: 2006 },
  { id: 3, title: "One Piece", episodes: 1100, score: "8.9", status: "watching", genres: ["Action", "Adventure"], year: 1999 },
  { id: 4, title: "Demon Slayer: Kimetsu no Yaiba", episodes: 26, score: 8.49, status: "completed", genres: ["Action", "Supernatural"], year: 2019 },
  { id: "5", title: "Bleach", episodes: "366", score: 7.9, status: "dropped", genres: ["Action", "Supernatural"], year: 2004 },
  { id: 6, title: "Chainsaw Man", episodes: 12, score: 8.51, status: "completed", genres: ["Action", "Gore"], year: 2022 },
  { id: 7, title: "Sword Art Online", episodes: 25, score: 7.2, status: "completed", genres: ["Action", "Isekai"], year: 2012 },
  { id: 8, title: "Fullmetal Alchemist: Brotherhood", episodes: 64, score: 9.1, status: "completed", genres: ["Action", "Adventure", "Drama"], year: 2009 },
  { id: 9, title: "Naruto", episodes: 220, score: 7.99, status: "completed", genres: ["Action", "Adventure"], year: 2002 },
  { id: 10, title: "Naruto: Shippuden", episodes: 500, score: 8.26, status: "watching", genres: ["Action", "Adventure"], year: 2007 },
  { id: 11, title: "Jujutsu Kaisen", episodes: 24, score: 8.6, status: "completed", genres: ["Action", "Supernatural"], year: 2020 },
  { id: 12, title: "Tokyo Ghoul", episodes: 12, score: 7.79, status: "dropped", genres: ["Action", "Horror"], year: 2014 },
  { id: 13, title: "My Hero Academia", episodes: "138", score: 7.85, status: "watching", genres: ["Action", "Sci-Fi"], year: 2016 },
  { id: 14, title: "Hunter x Hunter (2011)", episodes: 148, score: 9.04, status: "completed", genres: ["Action", "Adventure", "Fantasy"], year: 2011 },
  { id: 15, title: "Steins;Gate", episodes: 24, score: 9.07, status: "completed", genres: ["Sci-Fi", "Thriller"], year: 2011 },
  { id: 16, title: "Code Geass: Lelouch of the Rebellion", episodes: 25, score: 8.7, status: "completed", genres: ["Action", "Mecha", "Sci-Fi"], year: 2006 },
  { id: 17, title: "Cowboy Bebop", episodes: 26, score: 8.75, status: "completed", genres: ["Action", "Sci-Fi"], year: 1998 },
  { id: 18, title: "Neon Genesis Evangelion", episodes: 26, score: 8.35, status: "completed", genres: ["Action", "Mecha", "Psychological"], year: 1995 },
  { id: 19, title: "Vinland Saga", episodes: 24, score: 8.72, status: "completed", genres: ["Action", "Adventure", "Historical"], year: 2019 },
  { id: 20, title: "Mob Psycho 100", episodes: 12, score: 8.48, status: "completed", genres: ["Action", "Comedy", "Supernatural"], year: 2016 },
  { id: 21, title: "One Punch Man", episodes: 12, score: 8.5, status: "completed", genres: ["Action", "Comedy", "Sci-Fi"], year: 2015 },
  { id: 22, title: "Unknown Anime Project", episodes: null, score: null, status: "plan to watch", genres: [], year: 2025 },
  { id: 23, title: "Re:Zero - Starting Life in Another World", episodes: 25, score: 8.23, status: "completed", genres: ["Drama", "Fantasy", "Suspense"], year: 2016 },
  { id: 24, title: "Spirited Away", episodes: 1, score: 8.77, status: "completed", genres: ["Adventure", "Award Winning", "Supernatural"], year: 2001 },
  { id: 25, title: "Princess Mononoke", episodes: 1, score: 8.66, status: "completed", genres: ["Action", "Adventure", "Fantasy"], year: 1997 },
  { id: 26, title: "Your Name.", episodes: 1, score: 8.84, status: "completed", genres: ["Drama", "Supernatural"], year: 2016 },
  { id: 27, title: "A Silent Voice", episodes: 1, score: 8.93, status: "completed", genres: ["Award Winning", "Drama"], year: 2016 },
  { id: 28, title: "Cyberpunk: Edgerunners", episodes: 10, score: 8.6, status: "COMPLETED", genres: ["Action", "Sci-Fi"], year: 2022 },
  { id: 29, title: "Bocchi the Rock!", episodes: 12, score: 8.8, status: "completed", genres: ["Comedy"], year: 2022 },
  { id: 30, title: "Frieren: Beyond Journey's End", episodes: 28, score: 9.32, status: "completed", genres: ["Adventure", "Drama", "Fantasy"], year: 2023 },
  { id: 31, title: "Solo Leveling", episodes: 12, score: 8.28, status: "completed", genres: ["Action", "Fantasy"], year: 2024 },
  { id: 32, title: "Blue Lock", episodes: 24, score: 8.16, status: "watching", genres: ["Sports"], year: 2022 },
  { id: 33, title: "Haikyu!!", episodes: 25, score: 8.44, status: "completed", genres: ["Sports"], year: 2014 },
  { id: 34, title: "Kuroko's Basketball", episodes: 25, score: 8.05, status: "dropped", genres: ["Sports"], year: 2012 },
  { id: 35, title: "Initial D First Stage", episodes: 26, score: 8.32, status: "completed", genres: ["Action", "Racing"], year: 1998 },
  { id: 36, title: "Redline", episodes: 1, score: 8.28, status: "completed", genres: ["Action", "Racing", "Sci-Fi"], year: 2009 },
  { id: 37, title: "Wangan Midnight", episodes: 26, score: 7.42, status: "dropped", genres: ["Action", "Racing"], year: 2007 },
  { id: 38, title: "Fate/Zero", episodes: 13, score: 8.27, status: "completed", genres: ["Action", "Fantasy", "Supernatural"], year: 2011 },
  { id: 39, title: "Mushoku Tensei: Jobless Reincarnation", episodes: 11, score: 8.36, status: "completed", genres: ["Adventure", "Drama", "Fantasy", "Isekai"], year: 2021 },
  { id: 40, title: "KonoSuba: God's Blessing on This Wonderful World!", episodes: 10, score: 8.11, status: "completed", genres: ["Adventure", "Comedy", "Fantasy", "Isekai"], year: 2016 },
  { id: 41, title: "No Game No Life", episodes: 12, score: 8.08, status: "completed", genres: ["Comedy", "Fantasy", "Isekai"], year: 2014 },
  { id: 42, title: "Overlord", episodes: 13, score: 7.91, status: "completed", genres: ["Action", "Fantasy", "Isekai"], year: 2015 },
  { id: 43, title: "Toradora!", episodes: 25, score: 8.06, status: "dropped", genres: ["Comedy", "Drama", "Romance"], year: 2008 },
  { id: 44, title: "Kaguya-sama: Love is War", episodes: 12, score: 8.4, status: "completed", genres: ["Comedy", "Romance"], year: 2019 },
  { id: 45, title: "Spy x Family", episodes: 12, score: 8.48, status: "watching", genres: ["Action", "Comedy"], year: 2022 },
  { id: 46, title: "Black Clover", episodes: 170, score: 7.94, status: "watching", genres: ["Action", "Fantasy"], year: 2017 },
  { id: 47, title: "JoJo's Bizarre Adventure", episodes: 26, score: 8.13, status: "completed", genres: ["Action", "Adventure", "Supernatural"], year: 2012 },
  { id: 48, title: "Berserk (1997)", episodes: 25, score: 8.58, status: "completed", genres: ["Action", "Adventure", "Drama", "Fantasy", "Horror"], year: 1997 },
  { id: 49, title: "Ghost in the Shell: Stand Alone Complex", episodes: 26, score: 8.42, status: "completed", genres: ["Action", "Sci-Fi"], year: 2002 },
  { id: 50, title: "   Corrupted Entry   ", episodes: "invalid", score: -1, status: "UNKNOWN", genres: null, year: null }
];

const validStatuses = ["completed", "watching", "dropped", "plan to watch"];

function sanitize(rawList) {
  const currentYear = new Date().getFullYear();

  return rawList
    .filter(item => {
      const hasValidId = item.id !== null && item.id !== "" && !Number.isNaN(Number(item.id));
      const hasValidTitle = typeof item.title === "string" && item.title.trim() !== "";
      const hasValidEpisodes = item.episodes !== null && item.episodes !== "" && Number(item.episodes) > 0;
      const hasValidScore = item.score !== null && item.score !== "" && Number(item.score) >= 0 && Number(item.score) <= 10;
      const hasValidStatus = typeof item.status === "string" && validStatuses.includes(item.status.toLowerCase().trim());
      const hasValidGenres = Array.isArray(item.genres) && item.genres.length > 0;
      const hasValidYear = item.year !== null && item.year !== "" && Number(item.year) >= 1900 && Number(item.year) <= currentYear;

      return hasValidId && hasValidTitle && hasValidEpisodes && hasValidScore && hasValidStatus && hasValidGenres && hasValidYear;
    })
    .map(item => {
      return {
        id: Number(item.id),
        title: item.title.trim(),
        episodes: Number(item.episodes),
        score: Number(item.score),
        status: item.status.toLowerCase().trim(),
        genres: item.genres.map(genre => genre.trim()),
        year: Number(item.year)
      };
    });
}

// [EXPLAIN] recursion trace
function checkMatch(val, target) {
  if (Array.isArray(val)) return val.some(v => checkMatch(v, target));
  if (typeof val === "string") return val.toLowerCase().includes(String(target).toLowerCase());
  return val === Number(target);
}

function applyFilter(list, filter = {}) {
  return list.filter(item =>
        // [EXPLAIN] Object.entries + [key, rule]
Object.entries(filter).every(([key, rule]) => {
      if (rule == null) return true;
      const val = item[key];

      if (Array.isArray(rule)) {
        return rule.some(v => checkMatch(val, v));
      }
      if (typeof rule === "object") {
        if (rule.values) {
          return rule.type === "AND"
            ? rule.values.every(v => checkMatch(val, v))
            : rule.values.some(v => checkMatch(val, v));
        }
        return (rule.min === undefined || val >= rule.min) &&
               (rule.max === undefined || val <= rule.max);
      }
      return checkMatch(val, rule);
    })
  );
}

// [MISSING] no cache
function search(list, query = {}) {
  const result = applyFilter(list, query.filter);

  if (query.sort?.by) {
    const { by, order = "asc" } = query.sort;
    const dir = order === "desc" ? -1 : 1;

    result.sort((a, b) =>
      typeof a[by] === "string"
        ? a[by].localeCompare(b[by]) * dir
        : (a[by] - b[by]) * dir
    );
  }

const total = result.length;
  const limit = query.listing?.limit || total;
  const page = query.listing?.page || 1;

  return {
    data: result.slice((page - 1) * limit, page * limit),
    total,
    page,
    limit,
    totalPages: limit > 0 ? Math.ceil(total / limit) : 0
  };
}

function summarize(list, query = {}) {
  const data = applyFilter(list, query.filter);
  const count = data.length;
  if (!count) return { count: 0 };

  const totalEpisodes = data.reduce((sum, a) => sum + a.episodes, 0);
  const avgScore = data.reduce((sum, a) => sum + a.score, 0) / count;
  const scores = data.map(a => a.score);
  const years = data.map(a => a.year);

  const byStatus = {};
  data.forEach(a => byStatus[a.status] = (byStatus[a.status] || 0) + 1);

  return {
    count,
    totalEpisodes,
    avgScore: Number(avgScore.toFixed(2)),
        // [EXPLAIN] ...scores spread
maxScore: Math.max(...scores),
    minScore: Math.min(...scores),
    oldestYear: Math.min(...years),
    newestYear: Math.max(...years),
    byStatus
  };
}

const cleanAnimeData = sanitize(rawAnimeData);
console.debug(`Vyčištěno: ${cleanAnimeData.length} z ${rawAnimeData.length} záznamů.`);

const t1 = search(cleanAnimeData);
console.debug({
  total: t1.total,
  page: t1.page,
  limit: t1.limit,
  totalPages: t1.totalPages,
  vypisPolozek: t1.data.length
});


const t2 = search(cleanAnimeData, {
  filter: {
    status: ["completed", "watching"],
    genres: { type: "AND", values: ["Action", "Fantasy"] },
    score: { min: 8.0, max: 9.5 },
    episodes: { max: 150 }
  },
  sort: { by: "score", order: "desc" },
  listing: { limit: 3, page: 1 }
});
console.debug("Search:", t2);
const t3 = search(cleanAnimeData, {
  filter: { title: { type: "OR", values: ["Naruto", "Mushoku Tensei"] } },
  sort: { by: "title", order: "asc" }
});
console.debug(" OR filtr + sort podle názvu:", t3.data.map(a => a.title));

console.debug("Summarize (vše):", summarize(cleanAnimeData));
console.debug("Summarize (Sports):", summarize(cleanAnimeData, { filter: { genres: "Sports" } }));



const clean = sanitize(rawAnimeData);

const queries = [
  { filter: { status: "watching" } },
  { filter: { score: { min: 9.0 } } },
  { filter: { status: "completed", year: 2022 } },
  { filter: { genres: "Racing" } },
  { filter: { status: ["watching", "dropped"] } },
  { filter: { genres: { type: "AND", values: ["Action", "Fantasy"] } } },
  { filter: { genres: { type: "OR", values: ["Mecha", "Racing"] } } }
];

queries.forEach((q, i) => {
  const ids = search(clean, q).data.map(a => a.id);
  console.debug(`Test ${i + 1}:`, ids);
});

export { sanitize, search, summarize };
