import { testCase, testSummary } from "../src/tests/utils.mjs";
import { data as rawData } from "../src/data.mjs";
import { sanitize, search, summarize } from "./Rysanek.js";

console.debug = () => {};
console.log("=== [Rysanek.test.mjs] ===");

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

testCase("[PASS] Title substring { title: \"naruto\" }",
    () => mapIds(search(sanitized, { filter: { title: "naruto" } }).data),
    [9, 10]
);
testCase("[BUG 1] Exact number filter ignored: { year: 2022 } checks (2022).min and returns ALL completed anime!",
    () => mapIds(search(sanitized, { filter: { status: "completed", year: 2022 }, listing: { limit: 50 } }).data),
    [6, 28, 29]
);
testCase("[BUG 2] Exact score filter ignored: { score: 8.93 } returns all 8 items instead of [27]",
    () => mapIds(search(smallList, { filter: { score: 8.93 } }).data),
    [27]
);
testCase("[BUG 3] Cache poisoning: search(smallList, {}) returns cached 49-item list instead of smallList!",
    () => mapIds(search(smallList, { listing: { limit: 2, page: 1 } }).data),
    [24, 25]
);

testSummary();
