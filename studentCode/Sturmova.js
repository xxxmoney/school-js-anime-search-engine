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


// clean the data
function sanitize(rawList) {
    const cleanList = rawList.map(anime => {
        return {
            id: Number(anime.id),
            title: String(anime.title).trim(),

            episodes: anime.episodes === null ||
                !Number.isFinite(Number(anime.episodes))
                ? null
                : Number(anime.episodes),

            score: anime.score === null ||
                !Number.isFinite(Number(anime.score)) ||
                Number(anime.score) < 0 ||
                Number(anime.score) > 10
                ? null
                : Number(anime.score),

            status: String(anime.status).trim().toLowerCase(),

            genres: Array.isArray(anime.genres)
                ? anime.genres
                : [],

            year: anime.year === null ||
                !Number.isFinite(Number(anime.year))
                ? null
                : Number(anime.year)
        };
    });

    return cleanList;
}

// create new clean list
const cleanAnimeData = sanitize(rawAnimeData);

// search cache
const searchCache = {};

// search anime
function search(list, query = {}) {

    // log search
    console.debug("Search started:", query);

    // check cache
    const cacheKey = JSON.stringify(query);

    if (searchCache[cacheKey]) {
        return searchCache[cacheKey];
    }

    let results = list;

    const filter = query.filter || {};

        // [BUG] missing title, episodes, id, array genres, substring match
// status filter
    if (filter.status) {
        if (Array.isArray(filter.status)) {
            results = results.filter(anime =>
                filter.status.includes(anime.status)
            );
        } else {
            results = results.filter(anime =>
                anime.status === filter.status.toLowerCase()
            );
        }
    }

    // score filter
    if (filter.score) {
        if (filter.score.min !== undefined) {
            results = results.filter(anime =>
                anime.score !== null &&
                anime.score >= filter.score.min
            );
        }

        if (filter.score.max !== undefined) {
            results = results.filter(anime =>
                anime.score !== null &&
                anime.score <= filter.score.max
            );
        }
    }

    // year filter
    if (filter.year) {
        results = results.filter(anime =>
            anime.year === filter.year
        );
    }

    // genre filter
    if (typeof filter.genres === "string") {
        results = results.filter(anime =>
            anime.genres.includes(filter.genres)
        );
    }

    // genre AND filter
    if (filter.genres && filter.genres.type === "AND") {
        results = results.filter(anime =>
            filter.genres.values.every(genre =>
                anime.genres.includes(genre)
            )
        );
    }

    // genre OR filter
    if (filter.genres && filter.genres.type === "OR") {
        results = results.filter(anime =>
            filter.genres.values.some(genre =>
                anime.genres.includes(genre)
            )
        );
    }

    // sorting
    if (query.sort) {
        const sortBy = query.sort.by;
        const sortOrder = query.sort.order;

        results.sort((a, b) => {
            if (sortOrder === "asc") {
                return a[sortBy] > b[sortBy] ? 1 : -1;
            } else {
                return a[sortBy] < b[sortBy] ? 1 : -1;
            }
        });
    }

    // prepare output
        // [BUG] query.page / query.limit instead of query.listing
const page = query.page || 1;
    const limit = query.limit || 5;

    const total = results.length;
    const totalPages = Math.ceil(total / limit);

    const start = (page - 1) * limit;
    const end = start + limit;

    const pageData = results.slice(start, end);

    // return search results
    const output = {
        data: pageData,
        total: total,
        page: page,
        limit: limit,
        totalPages: totalPages
    };

    // save result in cache
    searchCache[cacheKey] = output;

    return output;
}

// summarize anime data
// [BUG] ignores query parameter
function summarize(list, query = {}) {
    const totalAnime = list.length;

    const completed = list.filter(anime =>
        anime.status === "completed"
    ).length;

    const watching = list.filter(anime =>
        anime.status === "watching"
    ).length;

    const dropped = list.filter(anime =>
        anime.status === "dropped"
    ).length;

    const scores = list.filter(anime =>
        anime.score !== null
    );

    const averageScore = scores.length > 0
        ? scores.reduce((sum, anime) => sum + anime.score, 0) / scores.length
        : 0;

    // return statistics
    return {
        totalAnime: totalAnime,
        completed: completed,
        watching: watching,
        dropped: dropped,
        averageScore: Number(averageScore.toFixed(2))
    };
}



console.debug("TEST 1 - watching");
console.debug(search(cleanAnimeData, {
    filter: { status: "watching" },
    limit: 50
}).data.map(anime => anime.id));

console.debug("TEST 2 - score min 9");
console.debug(search(cleanAnimeData, {
    filter: { score: { min: 9.0 } },
    limit: 50
}).data.map(anime => anime.id));

console.debug("TEST 3 - completed in 2022");
console.debug(search(cleanAnimeData, {
    filter: { status: "completed", year: 2022 },
    limit: 50
}).data.map(anime => anime.id));

console.debug("TEST 4 - Racing");
console.debug(search(cleanAnimeData, {
    filter: { genres: "Racing" },
    limit: 50
}).data.map(anime => anime.id));

console.debug("TEST 5 - watching or dropped");
console.debug(search(cleanAnimeData, {
    filter: { status: ["watching", "dropped"] },
    limit: 50
}).data.map(anime => anime.id));

console.debug("TEST 6 - Action AND Fantasy");
console.debug(search(cleanAnimeData, {
    filter: {
        genres: { type: "AND", values: ["Action", "Fantasy"] }
    },
    limit: 50
}).data.map(anime => anime.id));

console.debug("TEST 7 - Mecha OR Racing");
console.debug(search(cleanAnimeData, {
    filter: {
        genres: { type: "OR", values: ["Mecha", "Racing"] }
    },
    limit: 50
}).data.map(anime => anime.id));






export { sanitize, search, summarize };
