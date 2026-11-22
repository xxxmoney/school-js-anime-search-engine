// Raw Anime Backend Dump (Dirty Data - 50 Records)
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



function toNumber(value) {
  const number = Number(value);
  if (value === null || isNaN(number) || number < 0) {
    return null;
  }
  return number;
}

// [BUG] keeps ID 50 with nulls
function sanitize(rawList) {
  const result = [];

  for (let i = 0; i < rawList.length; i++) {
    const item = rawList[i];

    let genres = [];
    if (Array.isArray(item.genres)) {
      genres = item.genres;
    }

    result.push({
      id: Number(item.id),
      title: item.title.trim(),
      episodes: toNumber(item.episodes),
      score: toNumber(item.score),
      status: item.status.trim().toLowerCase(),
      genres: genres,
      year: toNumber(item.year)
    });
  }

  return result;
}


function matchText(itemValue, wanted) {
  if (Array.isArray(itemValue)) {
    for (let i = 0; i < itemValue.length; i++) {
      if (matchText(itemValue[i], wanted)) {
        return true;
      }
    }
    return false;
  }
    // [BUG] number as substring ("8.93".includes("9"))
return String(itemValue).toLowerCase().includes(String(wanted).toLowerCase());
}

function matchCondition(itemValue, condition) {
  if (Array.isArray(condition)) {
    for (let i = 0; i < condition.length; i++) {
      if (matchText(itemValue, condition[i])) {
        return true;
      }
    }
    return false;
  }

  if (typeof condition === "object") {
    if (condition.type === "AND") {
      for (let i = 0; i < condition.values.length; i++) {
        if (!matchText(itemValue, condition.values[i])) {
          return false;
        }
      }
      return true;
    }

    if (condition.type === "OR") {
      for (let i = 0; i < condition.values.length; i++) {
        if (matchText(itemValue, condition.values[i])) {
          return true;
        }
      }
      return false;
    }

    if (itemValue === null) {
      return false;
    }
    if (condition.min !== undefined && itemValue < condition.min) {
      return false;
    }
    if (condition.max !== undefined && itemValue > condition.max) {
      return false;
    }
    return true;
  }

  return matchText(itemValue, condition);
}

function filterList(list, filter) {
  if (filter === undefined) {
    filter = {};
  }

  const result = [];

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    let ok = true;

    for (const key in filter) {
      if (!matchCondition(item[key], filter[key])) {
        ok = false;
      }
    }

    if (ok) {
      result.push(item);
    }
  }

  return result;
}


// [MISSING] no cache
function search(list, query = {}) {
  // krok 1: filtr
  const result = filterList(list, query.filter);

  // krok 2: řazení
  if (query.sort) {
    const by = query.sort.by;
    const order = query.sort.order;

        // [EXPLAIN] bubble sort (result.length - 1 - i)
for (let i = 0; i < result.length; i++) {
      for (let j = 0; j < result.length - 1 - i; j++) {
        const a = result[j];
        const b = result[j + 1];
        let swap = false;

        if (order === "asc" && a[by] > b[by]) {
          swap = true;
        }
        if (order !== "asc" && a[by] < b[by]) {
          swap = true;
        }

        if (swap) {
          result[j] = b;
          result[j + 1] = a;
        }
      }
    }
  }

  let limit = 10;
  let page = 1;
  if (query.listing && query.listing.limit) {
    limit = query.listing.limit;
  }
  if (query.listing && query.listing.page) {
    page = query.listing.page;
  }

  const total = result.length;
  const start = (page - 1) * limit;
  const pageData = [];

  for (let k = start; k < start + limit && k < total; k++) {
    pageData.push(result[k]);
  }

  return {
    data: pageData,
    total: total,
    page: page,
    limit: limit,
    totalPages: Math.ceil(total / limit)
  };
}


function summarize(list, query = {}) {
  const items = filterList(list, query.filter);

  let scoreSum = 0;
  let scoreCount = 0;
  let totalEpisodes = 0;
  let best = null;
  let worst = null;
  let bestScore = 0;
  let worstScore = 0;
  const byStatus = {};

  for (let i = 0; i < items.length; i++) {
    const item = items[i];

    if (item.score !== null) {
      scoreSum = scoreSum + item.score;
      scoreCount++;

      if (best === null || item.score > bestScore) {
        best = item.title;
        bestScore = item.score;
      }
      if (worst === null || item.score < worstScore) {
        worst = item.title;
        worstScore = item.score;
      }
    }

    if (item.episodes !== null) {
      totalEpisodes = totalEpisodes + item.episodes;
    }

    if (byStatus[item.status] === undefined) {
      byStatus[item.status] = 0;
    }
    byStatus[item.status]++;
  }

  let averageScore = null;
  if (scoreCount > 0) {
    averageScore = Math.round((scoreSum / scoreCount) * 100) / 100;
  }

  return {
    count: items.length,
    averageScore: averageScore,
    best: best,
    worst: worst,
    totalEpisodes: totalEpisodes,
    byStatus: byStatus
  };
}


const animeList = sanitize(rawAnimeData);

console.debug("1) title obsahuje naruto:");
console.debug(search(animeList, { filter: { title: "naruto" } }));

console.debug("2) status completed/watching + žánry Action AND Fantasy, řazení podle score:");
console.debug(search(animeList, {
  filter: {
    status: ["completed", "watching"],
    genres: { type: "AND", values: ["Action", "Fantasy"] }
  },
  sort: { by: "score", order: "desc" },
  listing: { limit: 3, page: 2 }
}));

console.debug("3) score 8 až 9, max 20 epizod:");
console.debug(search(animeList, {
  filter: { score: { min: 8, max: 9 }, episodes: { max: 20 } },
  sort: { by: "year", order: "asc" },
  listing: { limit: 5 }
}));

console.debug("4) summarize všechno:");
console.debug(summarize(animeList));

console.debug("5) summarize dokončená:");
console.debug(summarize(animeList, { filter: { status: "completed" } }));

export { sanitize, search, summarize };
