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
    return value === null || isNaN(number) ? null : number;
}

function sanitize(rawList) {
    const statuses = ["completed", "watching", "dropped", "plan to watch"];

    const cleaned = rawList.map(item => ({
        id: toNumber(item.id),
        title: item.title.trim(),
        episodes: toNumber(item.episodes),
        score: item.score >= 0 ? toNumber(item.score) : null,
        status: item.status.trim().toLowerCase(),
        genres: item.genres || [],
        year: toNumber(item.year)
    }));

    const valid = cleaned.filter(item => statuses.includes(item.status));
    console.debug("sanitize:", rawList.length, "->", valid.length);
    return valid;
}

function matches(fieldValue, condition) {
    if (condition.min !== undefined || condition.max !== undefined) {
                // [EXPLAIN] -Infinity / Infinity defaults
const { min = -Infinity, max = Infinity } = condition;
        return fieldValue !== null && fieldValue >= min && fieldValue <= max;
    }

        // [VIBE / EXPLAIN] [].concat trick
const values = Array.isArray(condition) ? condition : [].concat(condition.values || condition);
    const fieldValues = [].concat(fieldValue);
        // [BUG] number as substring ("8.93".includes("9"))
const hasValue = wanted => fieldValues.some(one =>
        String(one).toLowerCase().includes(String(wanted).toLowerCase())
    );

    return condition.type === "AND" ? values.every(hasValue) : values.some(hasValue);
}

const cache = {};

function filterList(list, filter = {}) {
        // [BUG] cache key ignores list
const key = JSON.stringify(filter);

    if (cache[key]) {
        console.debug("cache HIT:", key);
        return cache[key];
    }

    console.debug("cache MISS:", key);
    cache[key] = list.filter(item =>
        Object.keys(filter).every(field => matches(item[field], filter[field]))
    );
    return cache[key];
}

function sortList(list, sort) {
    if (!sort) return list;

    const direction = sort.order === "desc" ? -1 : 1;
        // [EXPLAIN] why [...list]?
return [...list].sort((a, b) => {
        if (a[sort.by] === null) return 1;
        if (b[sort.by] === null) return -1;
        if (typeof a[sort.by] === "string") return a[sort.by].localeCompare(b[sort.by]) * direction;
        return (a[sort.by] - b[sort.by]) * direction;
    });
}

function search(list, query = {}) {
    const { limit = 10, page = 1 } = query.listing || {};

    const found = sortList(filterList(list, query.filter), query.sort);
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
    const items = filterList(list, query.filter);
    const scored = sortList(items.filter(item => item.score !== null), { by: "score", order: "desc" });
    const scoreSum = scored.reduce((sum, item) => sum + item.score, 0);

    const byStatus = {};
    items.forEach(item => {
        byStatus[item.status] = (byStatus[item.status] || 0) + 1;
    });

    return {
        count: items.length,
        averageScore: Math.round(scoreSum / scored.length * 100) / 100,
        bestAnime: scored[0].title,
        worstAnime: scored[scored.length - 1].title,
        totalEpisodes: items.reduce((sum, item) => sum + item.episodes, 0),
        byStatus: byStatus
    };
}

const animeList = sanitize(rawAnimeData);

console.debug(search(animeList, {
    filter: { status: ["completed", "watching"], genres: { type: "AND", values: ["Action", "Fantasy"] }, score: { min: 8 } },
    sort: { by: "year", order: "asc" },
    listing: { limit: 3, page: 1 }
}));
console.debug(summarize(animeList, { filter: { genres: "Sports" } }));
console.debug(summarize(animeList));

function test(name, actual, expected) {
    if (actual === expected) {
        console.debug("OK    ", name);
    } else {
        console.error("CHYBA ", name, "- čekal jsem", expected, "a dostal", actual);
    }
}

console.debug("--- testy ---");
const originalDebug = console.debug;
console.debug = () => {};
test("sanitize vyřadí poškozený záznam", animeList.length, 49);
test("sanitize ořízne mezery", animeList[0].title, "Attack on Titan");
test("sanitize změní text na číslo", animeList[1].episodes, 37);
test("title: substring bez ohledu na velikost", search(animeList, { filter: { title: "naruto" } }).total, 2);
test("status: pole hodnot (OR)", search(animeList, { filter: { status: ["watching", "dropped"] } }).total, 11);
test("genres: AND", search(animeList, { filter: { genres: { type: "AND", values: ["Action", "Fantasy"] } } }).total, 8);
test("genres: OR", search(animeList, { filter: { genres: { type: "OR", values: ["Sports", "Racing"] } } }).total, 6);
test("score: min", search(animeList, { filter: { score: { min: 9 } } }).total, 5);
test("episodes: max", search(animeList, { filter: { episodes: { max: 1 } } }).total, 5);
test("více vlastností najednou", search(animeList, { filter: { status: "completed", score: { min: 9 } } }).total, 5);
test("sort: score desc", search(animeList, { sort: { by: "score", order: "desc" } }).data[0].title, "Frieren: Beyond Journey's End");
test("sort: title asc", search(animeList, { sort: { by: "title" } }).data[0].title, "A Silent Voice");
test("výchozí limit", search(animeList).limit, 10);
test("výchozí strana", search(animeList).page, 1);
test("stránkování: totalPages", search(animeList, { listing: { limit: 5 } }).totalPages, 10);
test("stránkování: strana 2", search(animeList, { listing: { limit: 5, page: 2 } }).page, 2);
test("nic nenalezeno", search(animeList, { filter: { title: "xyz" } }).total, 0);
test("summarize: count", summarize(animeList).count, 49);
test("summarize: průměrné skóre", summarize(animeList).averageScore, 8.41);
test("summarize: nejlepší anime", summarize(animeList).bestAnime, "Frieren: Beyond Journey's End");

const logged = [];
console.debug = text => logged.push(text);
search(animeList, { filter: { title: "cache-test" } });
search(animeList, { filter: { title: "cache-test" } });
console.debug = originalDebug;
test("cache: první volání je MISS", logged[0], "cache MISS:");
test("cache: druhé volání je HIT", logged[1], "cache HIT:");

export { sanitize, search, summarize };
