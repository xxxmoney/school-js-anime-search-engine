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

const VALID_STATUS = ["completed", "watching", "dropped", "plan to watch"];

function normalize(raw) {
  const anime = {
    id: raw.id,
    title: raw.title,
    episodes: raw.episodes,
    score: raw.score,
    status: raw.status,
    genres: raw.genres,
    year: raw.year,
  };

  if (typeof anime.id === "string") 
      anime.id = Number(anime.id);

  if (typeof anime.title === "string") 
      anime.title = anime.title.trim();

  if (typeof anime.episodes === "string") 
      anime.episodes = Number(anime.episodes);

  if (typeof anime.score === "string") 
      anime.score = Number(anime.score);

  if (typeof anime.year === "string") 
      anime.year = Number(anime.year);

  if (typeof anime.status === "string") 
      anime.status = anime.status.trim().toLowerCase();

  return anime;
}

function isValid(anime) {
  if (!Number.isFinite(anime.id)) 
      return false;

  if (typeof anime.title !== "string" || anime.title === "") 
      return false;

  if (!Number.isFinite(anime.episodes) || anime.episodes <= 0) 
      return false;

  if (anime.score !== null && (!Number.isFinite(anime.score) || anime.score < 0 || anime.score > 10)) 
      return false;

  if (!VALID_STATUS.includes(anime.status)) 
      return false;

  if (!Array.isArray(anime.genres)) 
      return false;

  if (!Number.isFinite(anime.year)) 
      return false;

  return true;
}

function sanitize(rawList) {
  const cleanList = [];

  for (let i = 0; i < rawList.length; i++) {
    const anime = normalize(rawList[i]);

    if (isValid(anime)) {
      cleanList.push(anime);
    } else {
      console.warn("sanitize: vyřazen špatný záznam:", rawList[i]);
    }
  }

  return cleanList;
}

// [MISSING] no cache
function search(list, query = {}) {
  const filter = query.filter || {};
  const sort = query.sort || {};
  const listing = query.listing || {};

  const found = list.filter(anime =>
    Object.keys(filter).every(prop => {
      const value = anime[prop];
      const condition = filter[prop];
            // [EXPLAIN] String(value) on array
      // [BUG] number as substring ("8.93".includes("9"))
const text = String(value).toLowerCase();
      const has = wanted => text.includes(String(wanted).toLowerCase());

      if (condition.min !== undefined || condition.max !== undefined) {
        return value !== null
          && (condition.min === undefined || value >= condition.min)
          && (condition.max === undefined || value <= condition.max);
      }
      if (Array.isArray(condition)) return condition.some(has);
      if (condition.type === "AND") return condition.values.every(has);
      if (condition.type === "OR") return condition.values.some(has);
      return has(condition);
    })
  );

  if (sort.by) {
    found.sort((a, b) => {
      if (a[sort.by] > b[sort.by]) return 1;
      if (a[sort.by] < b[sort.by]) return -1;
      return 0;
    });

        // [EXPLAIN] default sort.order when undefined
if (sort.order !== "asc") found.reverse();
  }

  const page = listing.page > 0 ? listing.page : 1;
  const limit = listing.limit > 0 ? listing.limit : 10;
  const start = (page - 1) * limit;

  console.debug("search: nalezeno " + found.length + ", stránka " + page);

  return {
    data: found.slice(start, start + limit),
    total: found.length,
    page: page,
    limit: limit,
    totalPages: Math.ceil(found.length / limit),
  };
}

function summarize(list, query = {}) {
  const result = search(list, { filter: query.filter, listing: { limit: list.length } });
  const found = result.data;

  if (found.length === 0) {
    console.warn("summarize: filtru nic neodpovídá");
    return { count: 0 };
  }

  const scores = found.map(anime => anime.score).filter(score => score !== null);
  const episodes = found.map(anime => anime.episodes).filter(ep => ep !== null);
  const years = found.map(anime => anime.year);

  let averageScore = null;
  if (scores.length > 0) {
    const sum = scores.reduce((total, score) => total + score, 0);
    averageScore = Math.round((sum / scores.length) * 100) / 100;
  }

  let best = found[0];
  for (const anime of found) {
    if (anime.score > best.score) best = anime;
  }

  const byStatus = {};
  for (const anime of found) {
    byStatus[anime.status] = (byStatus[anime.status] || 0) + 1;
  }

  const byGenre = {};
  for (const anime of found) {
    for (const genre of anime.genres) {
      byGenre[genre] = (byGenre[genre] || 0) + 1;
    }
  }

  return {
    count: found.length,
    averageScore: averageScore,
    bestAnime: best.title,
    totalEpisodes: episodes.reduce((total, ep) => total + ep, 0),
    oldestYear: Math.min(...years),
    newestYear: Math.max(...years),
    byStatus: byStatus,
    byGenre: byGenre,
  };
}

const animeList = sanitize(rawAnimeData);

console.debug(search(animeList, { filter: { status: ["dropped", "watching"] } }));
console.debug(search(animeList, { filter: { genres: { type: "AND", values: ["Action", "Fantasy"] } } }));
console.debug(search(animeList, { filter: { score: { min: 8.5 }, episodes: { max: 50 } }, sort: { by: "score", order: "desc" }, listing: { limit: 5, page: 2 } }));

console.debug(summarize(animeList));
console.debug(summarize(animeList, { filter: { genres: "Racing" } }));

console.debug("status watching:", search(animeList, { filter: { status: "watching" }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [3, 10, 13, 32, 45, 46]");

console.debug("score min 9.0:", search(animeList, { filter: { score: { min: 9.0 } }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [1, 8, 14, 15, 30]");

console.debug("completed + rok 2022:", search(animeList, { filter: { status: "completed", year: 2022 }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [6, 28, 29]");

console.debug("žánr Racing:", search(animeList, { filter: { genres: "Racing" }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [35, 36, 37]");

console.debug("status watching nebo dropped:", search(animeList, { filter: { status: ["watching", "dropped"] }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [3, 5, 10, 12, 13, 32, 34, 37, 43, 45, 46]");

console.debug("žánry Action AND Fantasy:", search(animeList, { filter: { genres: { type: "AND", values: ["Action", "Fantasy"] } }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [1, 14, 25, 31, 38, 42, 46, 48]");

console.debug("žánry Mecha OR Racing:", search(animeList, { filter: { genres: { type: "OR", values: ["Mecha", "Racing"] } }, listing: { limit: 100 } }).data.map(anime => anime.id));
console.debug("čekám: [16, 18, 35, 36, 37]");

console.debug(summarize(animeList));
console.debug(summarize(animeList, { filter: { genres: "Racing" } }));


export { sanitize, search, summarize };
