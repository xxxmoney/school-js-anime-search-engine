import { testCase, testSummary } from "../src/tests/utils.mjs";
import { data as rawData } from "../src/data.mjs";
import { sanitize, search, summarize } from "./Beran.js";

console.debug = () => {};
console.log("=== [Beran.test.mjs] ===");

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

testCase("[PASS] Pagination works when no filter is needed (limit: 2, page: 2)",
    () => search(smallList, { listing: { limit: 2, page: 2 } }).data.map(a => a.id),
    [26, 27]
);
testCase("[BUG 1] Standard { filter: { status: \"watching\" } } fails because code reads query.status instead of query.filter.status!",
    () => mapIds(search(sanitized, { filter: { status: "watching" }, listing: { limit: 50 } }).data),
    [3, 10, 13, 32, 45, 46]
);
testCase("[BUG 2] Hardcoded title check: sanitize keeps corrupted record if title is not literally \"Corrupted Entry\"",
    () => sanitize([{ id: 99, title: "Bad Data", episodes: "invalid", score: 5, status: "completed", genres: ["Action"], year: 2020 }]).length,
    0
);
testCase("[BUG 3] Even without filter wrapper, exact year { year: 2022 } fails (only checks .min / .max)",
    () => mapIds(search(smallList, { year: 2022 }).data),
    [28, 29]
);

testSummary();
