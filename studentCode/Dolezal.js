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

const VALID_STATUSES = ["completed", "watching", "dropped", "plan to watch"];

function toNumber(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isNaN(n) ? null : n;
}

function sanitize(rawList) {
  const result = [];

  for (const item of rawList) {
    const score = toNumber(item.score);

    const anime = {
      id: toNumber(item.id),
      title: typeof item.title === "string" ? item.title.trim() : "",
      episodes: toNumber(item.episodes),
      score: score !== null && score >= 0 && score <= 10 ? score : null,
      status: String(item.status).trim().toLowerCase(),
      genres: Array.isArray(item.genres) ? item.genres : [],
      year: toNumber(item.year),
    };

    const isValid =
        VALID_STATUSES.includes(anime.status) &&
        anime.id !== null &&
        anime.title !== "" &&
        anime.episodes !== null &&
        anime.year !== null;

    if (isValid) {
      result.push(anime);
    } else {
      console.warn(`sanitize: vyřazen záznam id=${item.id}`);
    }
  }

  console.debug(`sanitize: ${rawList.length} záznamů na vstupu, ${result.length} po očištění`);
  return result;
}

const animeData = sanitize(rawAnimeData);

const cache = {};
let cacheHits = 0;

// [EXPLAIN] String(value) on array + typeof number fix
function has(value, wanted) {
  if (typeof value === "number") return value === Number(wanted);
  return String(value).toLowerCase().includes(String(wanted).toLowerCase());
}

function matches(value, condition) {
  if (value === null) return false;

  if (Array.isArray(condition)) return condition.some(wanted => has(value, wanted));
  if (condition.type === "AND") return condition.values.every(wanted => has(value, wanted));
  if (condition.type === "OR") return condition.values.some(wanted => has(value, wanted));

  if (condition.min !== undefined || condition.max !== undefined) {
        // [EXPLAIN] ?? -Infinity / Infinity
const min = condition.min ?? -Infinity;
    const max = condition.max ?? Infinity;
    return value >= min && value <= max;
  }

  return has(value, condition);
}

function findMatching(list, filter) {
    // [BUG] cache key ignores list
const key = JSON.stringify(filter);

  if (cache[key] === undefined) {
    cache[key] = list.filter(anime =>
        Object.keys(filter).every(prop => matches(anime[prop], filter[prop]))
    );
  } else {
    cacheHits++;
    console.debug("cache: použit uložený výsledek pro " + key);
  }

  return cache[key];
}

function sortList(list, by, order) {
  const direction = order === "desc" ? -1 : 1;

    // [EXPLAIN] why [...list]?
return [...list].sort((x, y) => {
    let a = x[by];
    let b = y[by];

    if (a === null && b === null) return 0;
    if (a === null) return 1;
    if (b === null) return -1;

    if (typeof a === "string") {
      a = a.toLowerCase();
      b = b.toLowerCase();
    }

    if (a < b) return -direction;
    if (a > b) return direction;
    return 0;
  });
}

function search(list, query = {}) {
  const filter = query.filter || {};
  const sort = query.sort || {};
  const listing = query.listing || {};

  const limit = listing.limit > 0 ? listing.limit : 10;
  const page = listing.page > 0 ? listing.page : 1;

  const found = findMatching(list, filter);
  const sorted = sort.by ? sortList(found, sort.by, sort.order) : found;
  const start = (page - 1) * limit;

  console.debug(`search: nalezeno ${found.length}, stránka ${page}`);

  return {
    data: sorted.slice(start, start + limit),
    total: found.length,
    page: page,
    limit: limit,
    totalPages: Math.ceil(found.length / limit),
  };
}

function summarize(list, query = {}) {
  const found = findMatching(list, query.filter || {});

  if (found.length === 0) console.warn("summarize: filtru nic neodpovídá");

  let scoreSum = 0;
  let scoreCount = 0;
  let totalEpisodes = 0;
  let best = null;
  const byStatus = {};
  const byGenre = {};

  for (const anime of found) {
    if (anime.score !== null) {
      scoreSum += anime.score;
      scoreCount++;
      if (best === null || anime.score > best.score) best = anime;
    }

    if (anime.episodes !== null) totalEpisodes += anime.episodes;

    byStatus[anime.status] = (byStatus[anime.status] || 0) + 1;

    for (const genre of anime.genres) {
      byGenre[genre] = (byGenre[genre] || 0) + 1;
    }
  }

  return {
    total: found.length,
    averageScore: scoreCount > 0 ? Math.round((scoreSum / scoreCount) * 100) / 100 : null,
    totalEpisodes: totalEpisodes,
    bestAnime: best ? best.title : null,
    countByStatus: byStatus,
    countByGenre: byGenre,
  };
}

console.debug("status dropped:", search(animeData, { filter: { status: "dropped" }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [5, 12, 34, 37, 43]");

console.debug("score 8.7 až 9.0:", search(animeData, { filter: { score: { min: 8.7, max: 9.0 } }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [1, 3, 16, 17, 19, 24, 26, 27, 29]");

console.debug("rok 2020 a novější:", search(animeData, { filter: { year: { min: 2020 } }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [6, 11, 28, 29, 30, 31, 32, 39, 45]");

console.debug("aspoň 100 epizod:", search(animeData, { filter: { episodes: { min: 100 } }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [3, 5, 9, 10, 13, 14, 46]");

console.debug("žánr Sports:", search(animeData, { filter: { genres: "Sports" }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [32, 33, 34]");

console.debug("žánry Comedy AND Romance:", search(animeData, { filter: { genres: { type: "AND", values: ["Comedy", "Romance"] } }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [43, 44]");

console.debug("žánry Horror OR Mystery:", search(animeData, { filter: { genres: { type: "OR", values: ["Horror", "Mystery"] } }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [2, 12, 48]");

console.debug("název obsahuje one:", search(animeData, { filter: { title: "one" }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [3, 21, 49]");

console.debug("složitý filtr:", search(animeData, { filter: { status: ["completed", "dropped"], genres: { type: "AND", values: ["Action", "Supernatural"] }, score: { min: 8 }, year: { min: 2015 } }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [4, 11, 20]");

console.debug("řazení podle roku od nejstaršího:", search(animeData, { sort: { by: "year", order: "asc" }, listing: { limit: 3 } }).data.map(anime => anime.id));
console.debug("čekám: [18, 25, 48]");

console.debug("bez zadání limitu se vrátí:", search(animeData).data.length);
console.debug("čekám: [10]");

console.debug("cache (stejný filter podruhé):", search(animeData, { filter: { status: "dropped" } }).total);
console.debug("čekám: [5] (a nad tím hláška 'cache: použit uložený výsledek')");

console.debug(summarize(animeData));
console.debug(summarize(animeData, { filter: { status: "dropped" } }));

export { sanitize, search, summarize };
