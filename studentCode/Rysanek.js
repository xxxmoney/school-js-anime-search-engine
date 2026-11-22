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



const cache = {};

function sanitize(rawList) {
  const result = [];

  for (const item of rawList) {
    const status = String(item.status).trim().toLowerCase();

    if (!["completed", "watching", "dropped", "plan to watch"].includes(status)) {
      console.warn("Vyhazuji záznam s id:", item.id);
      continue;
    }

    const score = Number(item.score);

    result.push({
      id: Number(item.id),
      title: item.title.trim(),
      episodes: item.episodes === null || isNaN(Number(item.episodes)) ? null : Number(item.episodes),
      score: item.score === null || score < 0 || isNaN(score) ? null : score,
      status: status,
      genres: Array.isArray(item.genres) ? item.genres : [],
      year: item.year
    });
  }

  console.debug("sanitize: zůstalo", result.length, "z", rawList.length);
  return result;
}

function filterList(list, filter) {
    // [BUG] cache key ignores list
const key = JSON.stringify(filter);

  if (cache[key]) {
    console.debug("cache: výsledek vzat z cache");
    return cache[key];
  }

  const found = list.filter(function (anime) {
    for (const property in filter) {
      const cond = filter[property];
      const value = anime[property];

            // [BUG] exact number filter missing (e.g. year: 2022)
if (typeof value === "number" || value === null) {
        if (value === null) return false;
        if (cond.min !== undefined && value < cond.min) return false;
        if (cond.max !== undefined && value > cond.max) return false;
      } else {
        const values = Array.isArray(value) ? value : [value];
                // [EXPLAIN] nested ternary
const texts = Array.isArray(cond) ? cond : typeof cond === "string" ? [cond] : cond.values;
        const hasText = (t) => values.some((v) => v.toLowerCase().includes(t.toLowerCase()));

        const ok = cond.type === "AND" ? texts.every(hasText) : texts.some(hasText);
        if (!ok) return false;
      }
    }
    return true;
  });

  cache[key] = found;
  console.debug("cache: výsledek uložen");
  return found;
}

function search(list, query = {}) {
  const sort = query.sort || {};
  const limit = (query.listing && query.listing.limit) || 10;
  const page = (query.listing && query.listing.page) || 1;

  const found = [...filterList(list, query.filter || {})];

  if (sort.by) {
    const direction = sort.order === "asc" ? 1 : -1;
    found.sort(function (a, b) {
      if (typeof a[sort.by] === "string") {
        return a[sort.by].localeCompare(b[sort.by]) * direction;
      }
      return (a[sort.by] - b[sort.by]) * direction;
    });
  }

  const start = (page - 1) * limit;

  return {
    data: found.slice(start, start + limit),
    total: found.length,
    page: page,
    limit: limit,
    totalPages: Math.ceil(found.length / limit)
  };
}

function summarize(list, query = {}) {
  const found = filterList(list, query.filter || {});

  let totalEpisodes = 0;
  let scoreSum = 0;
  let scoreCount = 0;
  let best = null;
  const byStatus = {};

  for (const anime of found) {
    if (anime.episodes !== null) {
      totalEpisodes += anime.episodes;
    }

    if (anime.score !== null) {
      scoreSum += anime.score;
      scoreCount++;

      if (best === null || anime.score > best.score) {
        best = anime;
      }
    }

    byStatus[anime.status] = (byStatus[anime.status] || 0) + 1;
  }

  return {
    count: found.length,
    totalEpisodes: totalEpisodes,
    averageScore: scoreCount > 0 ? Number((scoreSum / scoreCount).toFixed(2)) : null,
    bestAnime: best ? best.title : null,
    byStatus: byStatus
  };
}

function test(name, condition) {
  console.debug(condition ? "OK    " : "CHYBA ", name);
}

const clean = sanitize(rawAnimeData);

test("sanitize vyhodí chybný záznam", clean.length === 49);
test("sanitize ořízne title", clean[0].title === "Attack on Titan");
test("sanitize převede episodes na číslo", clean[1].episodes === 37);
test("sanitize převede score na číslo", clean[2].score === 8.9);
test("sanitize sjednotí status", clean[1].status === "completed");

test("search bez query má výchozí hodnoty", search(clean).limit === 10 && search(clean).page === 1);
test("search vrací správné totalPages", search(clean).totalPages === 5);
test("search podle title", search(clean, { filter: { title: "naruto" } }).total === 2);
test("search status jako pole", search(clean, { filter: { status: ["watching", "dropped"] } }).total === 11);
test("search genres AND", search(clean, { filter: { genres: { type: "AND", values: ["Action", "Fantasy"] } } }).total === 8);
test("search genres OR", search(clean, { filter: { genres: { type: "OR", values: ["Sports", "Racing"] } } }).total === 6);
test("search episodes max", search(clean, { filter: { episodes: { max: 1 } } }).total === 5);
test("search score min a max", search(clean, { filter: { score: { min: 9, max: 9.1 } } }).total === 4);
test("search sort podle score desc", search(clean, { sort: { by: "score", order: "desc" } }).data[0].title === "Frieren: Beyond Journey's End");
test("search sort podle title asc", search(clean, { sort: { by: "title", order: "asc" } }).data[0].title === "A Silent Voice");
test("search stránkování", search(clean, { listing: { limit: 5, page: 2 } }).data[0].id === 6);
test("search poslední stránka", search(clean, { listing: { limit: 20, page: 3 } }).data.length === 9);
test("search nic nenalezeno", search(clean, { filter: { title: "xyz" } }).total === 0);
test("cache vrací stejný výsledek", filterList(clean, { year: { min: 2020 } }) === filterList(clean, { year: { min: 2020 } }));

const summary = summarize(clean, { filter: { status: "completed" } });
console.debug(summary);
test("summarize count", summary.count === 37);
test("summarize bestAnime", summary.bestAnime === "Frieren: Beyond Journey's End");
console.debug(summarize(clean));

export { sanitize, search, summarize };
