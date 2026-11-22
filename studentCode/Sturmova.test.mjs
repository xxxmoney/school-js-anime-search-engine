import { testCase, testSummary } from "../src/tests/utils.mjs";
import { data as rawData } from "../src/data.mjs";
import { sanitize, search, summarize } from "./Sturmova.js";

console.debug = () => {};
console.log("=== [Sturmova.test.mjs] ===");

const sanitized = sanitize(rawData);

const smallList = [
    { id: 24, title: "Spirited Away", episodes: 1, score: 8.77, status: "completed", genres: ["Adventure", "Award Winning", "Supernatural"], year: 2001 },
    { id: 25, title: "Princess Mononoke", episodes: 1, score: 8.66, status: "completed", genres: ["Action", "Adventure", "Fantasy"], year: 1997 },
    { id: 26, title: "Your Name.", episodes: 1, score: 8.84, status: "completed", genres: ["Drama", "Supernatural"], year: 2016 },
    { id: 27, title: "A Silent Voice", episodes: 1, score: 8.93, status: "completed", genres: ["Award Winning", "Drama"], year: 2016 },
    { id: 28, title: "Cyberpunk: Edgerunners", episodes: 10, score: 8.6, status: "completed", genres: ["Action", "Sci-Fi"], year: 2022 },
    { id: 29, title: "Bocchi the Rock!", episodes: 12, score: 8.8, status: "completed", genres: ["Comedy"], year: 2022 },
    { id: 30, title: "Frieren: Beyond Journey's End", episodes: 28, score: 9.32, status: "completed", genres: ["Adventure", "Drama", "Fantasy"], year: 2023 },
    { id: 31, title: "Solo Leveling", episodes: 12, score: 8.28, status: "completed", genres: ["Action", "Fantasy"], year: 2024 },
];

function mapIds(list) {
    return list.map(item => item.id).toSorted((a, b) => a - b);
}

testCase("[PASS] Score min 9 (only 5 results, so default limit: 5 doesn't cut it off)",
    () => mapIds(search(sanitized, { filter: { score: { min: 9.0 } } }).data),
    [1, 8, 14, 15, 30]
);
testCase("[BUG 1] Wrong pagination path: reads query.limit instead of query.listing.limit (cuts 6 watching anime down to 5!)",
    () => mapIds(search(sanitized, { filter: { status: "watching" }, listing: { limit: 50, page: 1 } }).data),
    [3, 10, 13, 32, 45, 46]
);
testCase("[BUG 2] Missing title filter: { filter: { title: \"Spirited Away\" } } is completely ignored!",
    () => mapIds(search(smallList, { filter: { title: "Spirited Away" } }).data),
    [24]
);
testCase("[BUG 3] summarize(list, query) completely ignores query parameter!",
    () => summarize(sanitized, { filter: { genres: "Racing" } }).totalAnime,
    3
);

testSummary();
