import { testCase, testSummary } from "../src/tests/utils.mjs";
import { data as rawData } from "../src/data.mjs";
import { sanitize, search, summarize } from "./Zaigla.js";

console.debug = () => {};
console.log("=== [Zaigla.test.mjs] ===");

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

testCase("[PASS] Title substring & case-insensitive",
    () => mapIds(search(smallList, { filter: { title: "s" } }).data),
    [24, 25, 27, 28, 30, 31]
);
testCase("[PASS] Exact score { score: 9 }",
    () => mapIds(search(smallList, { filter: { score: 9 } }).data),
    []
);
testCase("[BUG 1] sanitize uses .map() without .filter() — Corrupted Entry (ID 50) stays in array!",
    () => sanitized.some(a => a.id === 50),
    false
);
testCase("[BUG 2] Sort by string field other than title (e.g. status) does string - string = NaN",
    () => search([
        { id: 1, title: "A", status: "watching", score: 8, episodes: 1, genres: [], year: 2020 },
        { id: 2, title: "B", status: "completed", score: 8, episodes: 1, genres: [], year: 2020 }
    ], { sort: { by: "status", order: "asc" } }).data.map(a => a.id),
    [2, 1]
);

testSummary();
