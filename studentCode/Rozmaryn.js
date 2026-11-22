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

function sanitize(rawList) {
    const cleanList = [];

    for (const anime of rawList) {
        if (!anime || typeof anime.title !== "string" || typeof anime.status !== "string") continue;
        if (!Array.isArray(anime.genres)) continue;

        const title = anime.title.trim();
        const status = anime.status.trim().toLowerCase();
        const id = Number(anime.id);
        const year = Number(anime.year);

        if (title === "" || status === "") continue;
        if (!Number.isInteger(id) || id < 1) continue;
        if (!Number.isInteger(year) || year < 1) continue;

        let episodes = null;
        if (anime.episodes !== null) {
            episodes = Number(anime.episodes);
            if (String(anime.episodes).trim() === "") continue;
            if (!Number.isInteger(episodes) || episodes < 0) continue;
        }

        let score = null;
        if (anime.score !== null) {
            score = Number(anime.score);
            if (String(anime.score).trim() === "") continue;
            if (!Number.isFinite(score) || score < 0 || score > 10) continue;
        }

        const genres = [];
        for (const genre of anime.genres) {
            if (typeof genre === "string" && genre.trim() !== "") {
                genres.push(genre.trim());
            }
        }
        cleanList.push({ id, title, episodes, score, status, genres, year });
    }
    return cleanList;
}

const animeList = sanitize(rawAnimeData);

const query = {
    filter: {
        title: "",
        status: ["completed", "watching"],
        genres: {
            type: "AND",
            values: ["Action", "Fantasy"]
        },
        score: {
            min: 2.0,
            max: 9.5
        },
        episodes: {
            max: 50
        }
    },
    sort: {
        by: "score",
        order: "desc"
    },
    listing: {
        limit: 10,
        page: 1
    }
};

// [MISSING] no cache
function filterData(list, filter = {}) {
    let result = list.slice();

    for (const field in filter) {
        const rule = filter[field];
        const next = [];

        if (rule && (rule.min !== undefined || rule.max !== undefined)) {
            for (const anime of result) {
                const number = anime[field];
                if (typeof number !== "number") continue;
                if (rule.min !== undefined && number < rule.min) continue;
                if (rule.max !== undefined && number > rule.max) continue;
                next.push(anime);
            }
        } else {
                        // [EXPLAIN] wanted & mode unification
let wanted = [rule];
            let mode = "OR";
            if (Array.isArray(rule)) {
                wanted = rule;
            } else if (rule && Array.isArray(rule.values)) {
                wanted = rule.values;
                mode = rule.type.toUpperCase();
            }

            for (const anime of result) {
                const value = anime[field];
                const values = Array.isArray(value) ? value : [value];
                let count = 0;

                for (const term of wanted) {
                    for (const item of values) {
                        let found = item === term;
                        if (typeof item === "string" && typeof term === "string") {
                            found = item.toLowerCase().includes(term.toLowerCase());
                        }
                        if (typeof item === "number" && typeof term === "string") {
                            found = item === Number(term);
                        }
                        if (found) {
                            count++;
                                                        // [EXPLAIN] why break here?
break;
                        }
                    }
                }
                if (mode === "AND" && count === wanted.length) next.push(anime);
                if (mode === "OR" && count > 0) next.push(anime);
            }
        }
        result = next;
    }
    return result;
}

function search(list, query = {}) {
    const result = filterData(list, query.filter);

    if (query.sort && query.sort.by) {
        const field = query.sort.by;
        result.sort(function (first, second) {
            const a = first[field];
            const b = second[field];
            if (a === b) return 0;
            if (a === null) return 1;
            if (b === null) return -1;

            let order;
            if (typeof a === "string") order = a.localeCompare(b);
            else order = a - b;
            if (query.sort.order === "desc") return -order;
            return order;
        });
    }

    let page = 1;
    let limit = 10;
    if (query.listing) {
        const requestedPage = Number(query.listing.page);
        const requestedLimit = Number(query.listing.limit);
        if (Number.isInteger(requestedPage) && requestedPage > 0) page = requestedPage;
        if (Number.isInteger(requestedLimit) && requestedLimit > 0) limit = requestedLimit;
    }

    const start = (page - 1) * limit;
    return {
        data: result.slice(start, start + limit),
        total: result.length,
        page: page,
        limit: limit,
        totalPages: Math.ceil(result.length / limit)
    };
}

function summarize(list, query = {}) {
    const result = filterData(list, query.filter);
    const stats = {
        total: result.length,
        totalEpisodes: 0,
        averageScore: null,
        minScore: null,
        maxScore: null
    };
    let sum = 0;
    let rated = 0;

    for (const anime of result) {
        if (anime.episodes !== null) stats.totalEpisodes += anime.episodes;

        const score = anime.score;
        if (score === null) continue;
        sum += score;
        rated++;
        if (stats.minScore === null || score < stats.minScore) stats.minScore = score;
        if (stats.maxScore === null || score > stats.maxScore) stats.maxScore = score;
    }

    if (rated > 0) stats.averageScore = sum / rated;
    return stats;
}

console.debug(search(animeList, query));
console.debug(summarize(animeList, query));


export { sanitize, search, summarize };
