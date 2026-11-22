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
    const result = [];    

    for (const anime of rawList) {
        const item = {
            id: Number(anime.id),
            title: anime.title.trim(),
            episodes: Number(anime.episodes),
            score: Number(anime.score),
            status: anime.status.trim().toLowerCase(),
            genres: anime.genres,
            year: Number(anime.year)
        };

                // [EXPLAIN] Number(null) === 0
if(item.year !== 0 && item.score !== 0) {
            result.push(item);
        }        
    }

    return result;
}

function matches(value, condition) {
    if (typeof value === "string" && typeof condition === "string") {
        console.debug("Using string filter");
        return value.toLowerCase().includes(condition.toLowerCase());
    } 
    if (Array.isArray(value) && typeof condition !== "object") {
        console.debug("Using value array filter");
        for(let item of value) {
            const isMatch = matches(item, condition);   
            if(isMatch) {
                return true;
            }
        }

        return false;
    }
    if (Array.isArray(condition)) {
        for(let item of condition) {
            const isMatch = matches(value, item);   
            if(isMatch) {
                return true;
            }
        }
    }
    if(typeof condition === "object" && (condition.min !== undefined || condition.max !== undefined)){
        return (condition.min === undefined || value >= condition.min) && 
            (condition.max === undefined || value <= condition.max);
    }
    if (typeof condition === "object" && condition.type !== undefined && condition.values !== undefined){
        console.debug("Using complex filter");

        if(condition.type.toLowerCase() ==="or") {
            console.debug("Using complex filter OR");
            return matches(value, condition.values);
        }
        if(condition.type.toLowerCase() ==="and") {
            console.debug("Using complex filter AND");

            for(let item of condition.values) {
                console.debug(`Matching complex filter: ${value}, ${item}`); 
                const isMatch = matches(value, item); 
                 console.debug(`Matching complex filter: ${value}, ${item}: ${isMatch}`); 
                if (!isMatch) {
                    return false;
                }
            }
            return true;
        } 
    }

    return value === condition;
}

function search(list, query = {}) {
    let result = [];
    let filter = query.filter || {};

    for (let anime of list) {
        let found = true;

        for (let property in filter) {
            if (filter[property] !== undefined && !matches(anime[property], filter[property])) {
                found = false;
                break;
            }
        }

        if (found) {
            result.push(anime);
        }
    }

    let sort = query.sort || {};
    if (sort.by !== undefined && sort.order !== undefined) {
            result.sort((dataFirst, dataSecond) => {
            const valueFirst = dataFirst[sort.by];
            const valueSecond = dataSecond[sort.by];
                        // [EXPLAIN] sort by string (title)
if(sort.order ==="asc") {
                return valueFirst - valueSecond;
            }
            if(sort.order ==="desc")
            {
                return valueSecond - valueFirst;
            }
            
        });
    
    } 

    let listed = undefined;
    let listing = query.listing || {};
    if (listing.limit !== undefined && listing.page !== undefined) {
        let startIndex = listing.limit * (listing.page -1)
        let endIndex = startIndex + listing.limit
        listed = result.slice(startIndex, endIndex)
        
        return {
            data: listed,
                        // [BUG] listed.length vs result.length
total: listed.length
        };
    }

    return {
        data: result,
        total: result.length
    };
}

function summarize(list, query = {}) {
    let result = search(list, query);
    let episodes = 0;
    let completed = 0;
    let watching = 0;
    let dropped = 0;

    for (let anime of result.data) {
        if (anime.episodes > 0) {
            episodes += anime.episodes;
        }

        if (anime.status === "completed") {
            completed++;
        }

        if (anime.status === "watching") {
            watching++;
        }

        if (anime.status === "dropped") {
            dropped++;
        }
    }

    return {
        count: result.total,
        totalEpisodes: episodes,
        completedCount: completed,
        watchingCount: watching,
        droppedCount: dropped
    };
}


const clean = sanitize(rawAnimeData);

// const filtered = search(clean, {
//     filter: {
//         genres: {
//             type: "OR",
//             values: ["action", "fantasy"]
//         }
//     },
//     sort: {
//         by: "id",
//         order: "asc"
//     },
//     listing: {
//         limit: 5,
//         page:  2,
//     }
    
// });

const filtered = search(clean, {
    filter: {
        genres: { type: "OR", values: ["Mecha", "Racing"] }
    }
});
console.debug(filtered)

export { sanitize, search, summarize };
