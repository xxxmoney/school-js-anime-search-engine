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

/*
* @param {Array} rawList - Původní "špinavá" data ze serveru
* @returns {Array} - Očištěná data (ať se s nimi dá dobře pracovat)
*/
function sanitize(rawList) {
    let cleanList = [];
    const povoleneVstupy = ["completed", "watching", "dropped", "plan to watch"]

    for (let i = 0; i < rawList.length; i++) {
        let item = rawList[i]

        if (typeof item.id === "string")
            item.id = Number(item.id);

        if (typeof item.episodes === "string")
            item.episodes = Number(item.episodes);

        if (typeof item.score === "string")
            item.score = Number(item.score);
        
        item.title = item.title.trim();
                // [BUG] hardcoded "Corrupted Entry"
if (item.title == "Corrupted Entry")
            continue;

        if (item.episodes == "invalid")
            continue;

        if (item.score < 0)
            continue;

        item.status = item.status.toLowerCase().trim();
        if (!povoleneVstupy.includes(item.status))
            continue;

        if(item.genres == null || item.year == null || item.score == null)
            continue;

        cleanList.push(item);
    }
    return cleanList;
}
const cleanList = sanitize(rawAnimeData);

/*
* @param {Array} list - Data
* @param {Object} query - Query objekt pro filtraci
* @returns {Object} - Objekt s novým pole vyhovujících - viz struktura níž
*/
const searchCache = {}

function search(list, query = {}) {
        // [BUG] cache key ignores list
const cacheKey = JSON.stringify(query);
    if (searchCache[cacheKey]) {
        console.debug("Výsledek načtený z cache")
        return searchCache[cacheKey];
    }
        // [BUG] missing query.filter wrapper
let filteredList = list.filter(item => {
        if (query.id && item.id !== query.id)
            return false;
        if (query.title && !item.title.includes(query.title))
            return false;
        if (query.status) {
            if (Array.isArray(query.status)) {
                const hasMatch = query.status.some(s => s == item.status)
                if (!hasMatch)
                    return false;
            }
            else
            if (item.status !== query.status)
                return false;
        }
                // [BUG] crashes if genres is string/array
if (query.genres) {
            const type = query.genres.type?.toUpperCase() || "OR";
            if (type == "AND") {
                const haveAll = query.genres.values.every (g => item.genres.includes(g));
                if (!haveAll)
                    return false;
            }
            if (type == "OR") {
                const haveAtleast = query.genres.values.some(g => item.genres.includes(g));
                if (!haveAtleast)
                    return false;
            }
        }
                // [BUG] min/max only (ignores exact number)
if (query.score) {
            if ((query.score.min !== undefined && item.score < query.score.min) || query.score.max !== undefined && item.score > query.score.max)
                return false;
        }
        if (query.episodes) {
            if ((query.episodes.min !== undefined && item.episodes < query.episodes.min) || query.episodes.max !== undefined && item.episodes > query.episodes.max)
                return false;
        }
        if (query.year) {
            if ((query.year.min !== undefined && item.year < query.year.min) || query.year.max !== undefined && item.year > query.year.max)
                return false;
        }
        return true;
    });
    
    if(query.sort && query.sort.by) {
        const by = query.sort.by;
        const order = query.sort.order || "asc";

        filteredList.sort((a,b) => {
        if (a[by] < b[by])
            return -1;
        if (a[by] > b[by])
            return 1;
        return 0;
        });

        if (query.sort.order == "desc")
            filteredList.reverse();
    }

    const page = query.listing?.page || 1;
    const limit = query.listing?.limit || 10;
    
    const total = filteredList.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const data = filteredList.slice(startIndex, startIndex + limit);

    const result = {
        data,
        total,
        page,
        limit,
        totalPages
    };
    searchCache[cacheKey] = result;

    return result;
}


const find = search(cleanList, {
    status: "completed",
    sort: { by: "score", order: "desc" },
    listing: {
        limit: 5,
        page: 2
    }
});

/*
* @param {Array} list - Data
* @param {Object} query - Query objekt pro filtraci
* @returns {Object} - Statistiky - minimálně 5 různých vlastností - nechám
strukturu na vás
*/

function summarize(list, query = {}) {
    const filtered = search(list , {...query, sort: { by: "score", order: "desc" }, listing: { limit: list.length, page: 1 } }).data;

    const totalAnime = filtered.length;
    const statusCount = {
        completed: filtered.filter(item => item.status === "completed").length,
        watching: filtered.filter(item => item.status === "watching").length,
        dropped: filtered.filter(item => item.status === "dropped").length,
        planToWatch: filtered.filter(item => item.status === "plan to watch").length
    };
    const scoreSum = filtered.reduce((sum, item) => sum + item.score, 0);
    const averageScore = scoreSum / filtered.length;
    const bestAnime = filtered[0] ? `${filtered[0].title}, Score: ${filtered[0].score}` : null;
    
    const tenYearsDiff = new Date().getFullYear() - 10;
    const last10YearsResult = filtered.find(item => item.year >= tenYearsDiff);
    const bestLast10Years = last10YearsResult ? `${last10YearsResult.title}, Score: ${last10YearsResult.score}` : null;

    return {
        totalAnime,
        statusCount,
        averageScore,
        bestAnime,
        bestLast10Years
    };
}

console.debug(summarize(cleanList));

console.debug(summarize(cleanList, { status: "completed" , genres: {type: "AND", values: ["Action", "Fantasy"]}}));
console.debug(summarize(cleanList, { status: "completed" , genres: {values: ["Action", "Fantasy"]}}));
console.debug(summarize(cleanList, { status: "completed" , genres: {values: ["Action", "Fantasy"]}}));



export { sanitize, search, summarize };
