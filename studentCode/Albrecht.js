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


// [CLONE] 99% Stratil.js (let vs const)
function sanitize(rawList) {
    let cleanList = [];

    for (let i = 0; i < rawList.length; i++) {
        let anime = rawList[i];

        if (!anime || typeof anime.title !== "string" || anime.title.trim() === "") {
            continue;
        }

        let id = Number(anime.id);
        let episodes = Number(anime.episodes);
        let score = Number(anime.score);
        let year = Number(anime.year);

        if (anime.episodes === null || anime.score === null || anime.year === null ||
            isNaN(id) || isNaN(episodes) || episodes <= 0 ||
            isNaN(score) || score < 0 || score > 10 || isNaN(year)) {
            continue;
        }

        let genres = Array.isArray(anime.genres) ? anime.genres : [];
        let status = String(anime.status).toLowerCase();

        if (status === "unknown") {
            status = "plan to watch";
        }

        cleanList.push({
            id: id,
            title: anime.title.trim(),
            episodes: episodes,
            score: score,
            status: status,
            genres: genres,
            year: year
        });
    }

    return cleanList;
}

let cleanAnimeData = sanitize(rawAnimeData);

console.debug(cleanAnimeData);


// [BUG] exact === (no substring / lowercase)
function matchesValue(value, wanted) {
    if (Array.isArray(value)) {
        for (let i = 0; i < value.length; i++) {
            if (value[i] === wanted) {
                return true;
            }
        }
        return false;
    }

    return value === wanted;
}


let searchCache = {};

function search(list, query = {}) {
    let filter = query.filter || {};
    let filterKey = JSON.stringify([list, filter]);
    let results;

    if (searchCache[filterKey] !== undefined) {
                // [EXPLAIN] why .slice()?
results = searchCache[filterKey].slice();
    } else {
        results = list.filter(function(anime) {
            for (let property in filter) {
                let wanted = filter[property];
                let value = anime[property];

                if (wanted && typeof wanted === "object" && !Array.isArray(wanted)) {
                    if (wanted.min !== undefined || wanted.max !== undefined) {
                        if (wanted.min !== undefined && value < wanted.min) {
                            return false;
                        }

                        if (wanted.max !== undefined && value > wanted.max) {
                            return false;
                        }
                    }
                    else if (Array.isArray(wanted.values)) {
                                                // [EXPLAIN] count++ with duplicate values
let count = 0;

                        for (let i = 0; i < wanted.values.length; i++) {
                            if (matchesValue(value, wanted.values[i])) {
                                count++;
                            }
                        }

                        if (wanted.type === "AND" && count !== wanted.values.length) {
                            return false;
                        }

                        if (wanted.type === "OR" && count === 0) {
                            return false;
                        }
                    }
                }
                else if (Array.isArray(wanted)) {
                    let found = false;

                    for (let i = 0; i < wanted.length; i++) {
                        if (matchesValue(value, wanted[i])) {
                            found = true;
                        }
                    }

                    if (!found) {
                        return false;
                    }
                }
                else {
                    if (!matchesValue(value, wanted)) {
                        return false;
                    }
                }
            }

            return true;
        });

        searchCache[filterKey] = results.slice();
    }

    if (query.sort && query.sort.by) {
        let property = query.sort.by;
        let order = query.sort.order;

        results.sort(function(a, b) {
            if (typeof a[property] === "string") {
                if (order === "desc") {
                    return b[property].localeCompare(a[property]);
                }

                return a[property].localeCompare(b[property]);
            }

            if (order === "desc") {
                return b[property] - a[property];
            }

            return a[property] - b[property];
        });
    }

    let limit = query.listing && query.listing.limit > 0
        ? query.listing.limit
        : 10;

    let page = query.listing && query.listing.page > 0
        ? query.listing.page
        : 1;

    let total = results.length;
    let totalPages = Math.ceil(total / limit);
    let start = (page - 1) * limit;

    console.debug("Pocet vysledku:", total);

    return {
        data: results.slice(start, start + limit),
        total: total,
        page: page,
        limit: limit,
        totalPages: totalPages
    };
}


function summarize(list, query = {}) {
    let data = search(list, {
        filter: query.filter,
        listing: { limit: list.length || 1, page: 1 }
    }).data;

    let totalScore = 0;
    let totalEpisodes = 0;
    let highestScore = 0;
    let lowestScore = 10;

    let statuses = {};
    let genres = {};

    for (let i = 0; i < data.length; i++) {
        let anime = data[i];

        totalScore += anime.score;
        totalEpisodes += anime.episodes;

        if (anime.score > highestScore) {
            highestScore = anime.score;
        }

        if (anime.score < lowestScore) {
            lowestScore = anime.score;
        }

        if (statuses[anime.status]) {
            statuses[anime.status]++;
        } else {
            statuses[anime.status] = 1;
        }

        for (let j = 0; j < anime.genres.length; j++) {
            let genre = anime.genres[j];

            if (genres[genre]) {
                genres[genre]++;
            } else {
                genres[genre] = 1;
            }
        }
    }

    return {
        total: data.length,
        averageScore: data.length ? totalScore / data.length : 0,
        averageEpisodes: data.length ? totalEpisodes / data.length : 0,
        highestScore: data.length ? highestScore : 0,
        lowestScore: data.length ? lowestScore : 0,
        statuses: statuses,
        genres: genres
    };
}


function showIds(query) {
    let result = search(cleanAnimeData, {
        ...query,
        listing: { limit: cleanAnimeData.length, page: 1 }
    });

    console.debug(result.data.map(function(anime) {
        return anime.id;
    }));
}


console.debug("TEST 1 - Status watching");
showIds({
    filter: { status: "watching" }
});

console.debug("TEST 2 - Score minimalne 9");
showIds({
    filter: { score: { min: 9.0 } }
});

console.debug("TEST 3 - Status completed a rok 2022");
showIds({
    filter: { status: "completed", year: 2022 }
});

console.debug("TEST 4 - Zanr Racing");
showIds({
    filter: { genres: "Racing" }
});

console.debug("TEST 5 - Vice statusu");
showIds({
    filter: { status: ["watching", "dropped"] }
});

console.debug("TEST 6 - Zanry AND");
showIds({
    filter: {
        genres: {
            type: "AND",
            values: ["Action", "Fantasy"]
        }
    }
});

console.debug("TEST 7 - Zanry OR");
showIds({
    filter: {
        genres: {
            type: "OR",
            values: ["Mecha", "Racing"]
        }
    }
});

console.debug("TEST 8 - Razeni podle score");
console.debug(search(cleanAnimeData, {
    sort: { by: "score", order: "desc" }
}));

console.debug("TEST 9 - Strankovani");
console.debug(search(cleanAnimeData, {
    listing: { limit: 5, page: 2 }
}));

console.debug("TEST 10 - Statistiky");
console.debug(summarize(cleanAnimeData));

console.debug("TEST 11 - Statistiky Naruto");
console.debug(summarize(cleanAnimeData, {
    filter: { title: "Naruto" }
}));




export { sanitize, search, summarize };
