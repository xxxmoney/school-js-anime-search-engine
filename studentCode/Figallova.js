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

/** 
 * @param {Array} rawList - Původní "špinavá" data ze serveru 
 * @returns {Array} - Očištěná data (ať se s nimi dá dobře pracovat) 
 */ 
function sanitize(rawList) { 
  
    // [BUG] mutates objects, keeps ID 50, skips id
let cleanedData = [];

 
  for (let item of rawList) {
    
   
    if (typeof item.title === "string") {
      item.title = item.title.trim();
    }

    if (typeof item.episodes === "string") {
            // [EXPLAIN] unary + operator
item.episodes = +item.episodes
    }

    if (typeof item.score === "string") {
      item.score = +item.score
    }

    
    if (typeof item.status === "string") {
      item.status = item.status.toLowerCase();
    }

    cleanedData.push(item);
  }

  return cleanedData;
}


/**
 * @param {Array} list Data (očištěná data z funkce sanitize)
 * @param {Object} query Query objekt pro filtraci
 * @returns {Object} Objekt s daty a informacemi o stránkování
 */
function search(list, query = {}) {
  // 1. FILTROVÁNÍ
  // Zkopírujeme si pole, abychom neupravovali původní data.
  // Pokud query.filter neexistuje, přeskočíme filtr a vezmeme všechna data.
  let filteredData = list;

  if (query.filter) {
    filteredData = list.filter(function(item) {
      
            // [VIBE] [cite: 4] tag
// Filtr podle názvu (case-insensitive)[cite: 4]
      if (query.filter.title) {
        let animeTitle = (item.title || "").toLowerCase();
        let searchedText = query.filter.title.toLowerCase();
        if (!animeTitle.includes(searchedText)) return false;
      }

      // Filtr podle statusu (implicitní OR - stačí jeden)[cite: 4]
      if (query.filter.status && query.filter.status.length > 0) {
        if (!query.filter.status.includes(item.status)) return false;
      }

            // [BUG] min/max only (ignores exact number)
// Filtr pro minimální a maximální skóre[cite: 4]
      if (query.filter.score) {
        if (query.filter.score.min !== undefined && item.score < query.filter.score.min) return false;
        if (query.filter.score.max !== undefined && item.score > query.filter.score.max) return false;
      }

      // Filtr pro minimální a maximální počet epizod[cite: 4]
      if (query.filter.episodes) {
        if (query.filter.episodes.min !== undefined && item.episodes < query.filter.episodes.min) return false;
        if (query.filter.episodes.max !== undefined && item.episodes > query.filter.episodes.max) return false;
      }

            // [BUG] ignores string/array genres & year/id
// Filtr podle žánrů s logikou AND / OR[cite: 4]
      if (query.filter.genres && query.filter.genres.values && item.genres) {
        let hledaneZanry = query.filter.genres.values;
        
        if (query.filter.genres.type === "AND") {
          // Musí obsahovat VŠECHNY žánry
          let maVsechny = hledaneZanry.every(zanr => item.genres.includes(zanr));
          if (!maVsechny) return false;
        } 
        else if (query.filter.genres.type === "OR") {
          // Stačí ALESPOŇ JEDEN žánr
          let maAlesponJeden = hledaneZanry.some(zanr => item.genres.includes(zanr));
          if (!maAlesponJeden) return false;
        }
      }

      // Pokud anime prošlo všemi "if" pastmi bez return false, necháme si ho
      return true;
    });
  }

  // 2. ŘAZENÍ
  if (query.sort && query.sort.by) {
    let vlastnost = query.sort.by;   // např. "score", "year"[cite: 4]
    let smer = query.sort.order;     // "asc" nebo "desc"[cite: 4]

    filteredData.sort(function(a, b) {
      if (a[vlastnost] < b[vlastnost]) return smer === "asc" ? -1 : 1;
      if (a[vlastnost] > b[vlastnost]) return smer === "asc" ? 1 : -1;
      return 0; // Jsou si rovny
    });
  }

  // 3. STRÁNKOVÁNÍ
  // Nastavení výchozích hodnot, pokud je uživatel nezadá[cite: 4, 5]
  let limit = (query.listing && query.listing.limit) ? query.listing.limit : 10;
  let page = (query.listing && query.listing.page) ? query.listing.page : 1;

  let total = filteredData.length;
  let totalPages = Math.ceil(total / limit); // Zaokrouhlíme nahoru (např. 12 položek / 5 limit = 3 stránky)

  // Oříznutí pole podle toho, na jaké jsme stránce
  let startIndex = (page - 1) * limit;
  let endIndex = startIndex + limit;
  let pagedData = filteredData.slice(startIndex, endIndex);

  // Vrácení struktury podle zadání
  return {
    data: pagedData,
    total: total,
    page: page,
    limit: limit,
    totalPages: totalPages
  };
}

/**
 * @param {Array} list Data
 * @param {Object} query Query objekt pro filtraci (použito pro vyfiltrování dat před statistikou)
 * @returns {Object} Objekt se statistikami z 5 různých vlastností[cite: 3]
 */
function summarize(list, query = {}) {
  // Nejprve si data vyfiltrujeme podle zadaného query, 
  // abychom dělali statistiky jen z toho, co uživatele zajímá.
  // Nechceme ale stránkovat, takže si nastavíme limit na nekonečno (nebo prostě vypneme listing).
    // [EXPLAIN] ...query spread
let myQuery = { ...query, listing: { limit: 99999, page: 1 } };
  let result = search(list, myQuery);
  let platnaData = result.data;

  // 1. STATISTIKA: Celkový počet nalezených anime
  let totalCount = platnaData.length;

  // Pokud nemáme žádná data, vrátíme nuly, abychom nedělili nulou
  if (totalCount === 0) {
    return {
      totalCount: 0,
      averageScore: 0,
      totalEpisodes: 0,
      oldestYear: null,
      statusCounts: {}
    };
  }

  // Příprava pomocných proměnných pro výpočty
  let sumScore = 0;
  let validScoreCount = 0;
  let totalEpisodes = 0;
  let oldestYear = 9999;
  let statusCounts = {};

  // Projdeme vyfiltrovaná data cyklem a posčítáme si, co potřebujeme
  for (let item of platnaData) {
    
    // 2. STATISTIKA: Průměrné skóre (ignorujeme anime bez skóre)
    if (item.score > 0) {
      sumScore += item.score;
      validScoreCount++;
    }

    // 3. STATISTIKA: Celkový součet všech epizod (pokud je to číslo)
    if (!isNaN(item.episodes) && item.episodes !== null) {
      totalEpisodes += item.episodes;
    }

    // 4. STATISTIKA: Nejstarší anime (rok vydání)
    if (item.year && item.year < oldestYear) {
      oldestYear = item.year;
    }

    // 5. STATISTIKA: Počet anime podle statusu (kolik jich má completed, watching, atd.)
    let currentStatus = item.status;
    if (statusCounts[currentStatus]) {
      statusCounts[currentStatus]++;
    } else {
      statusCounts[currentStatus] = 1;
    }
  }

  // Finální výpočet průměru (ochrana proti dělení nulou)
  let averageScore = validScoreCount > 0 ? (sumScore / validScoreCount).toFixed(2) : 0;

  // Vrácení hotového objektu s 5 statistikami
  return {
    totalAnime: totalCount,
    averageScore: Number(averageScore), // Převod zpět na číslo
    totalEpisodes: totalEpisodes,
    oldestAnimeYear: oldestYear === 9999 ? null : oldestYear,
    statusBreakdown: statusCounts
  };
}



export { sanitize, search, summarize };
