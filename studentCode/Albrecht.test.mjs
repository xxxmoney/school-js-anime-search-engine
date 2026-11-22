import { testCase, testSummary } from "../src/tests/utils.mjs";
import { data as rawData } from "../src/data.mjs";
import { sanitize, search, summarize } from "./Albrecht.js";

console.debug = () => {};
console.log("=== [Albrecht.test.mjs] ===");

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

testCase("[PASS] Exact genre match { genres: \"Racing\" }",
    () => mapIds(search(sanitized, { filter: { genres: "Racing" }, listing: { limit: 50 } }).data),
    [35, 36, 37]
);
testCase("[BUG 1] Title substring { title: \"s\" } — fails because matchesValue uses ===",
    () => mapIds(search(smallList, { filter: { title: "s" } }).data),
    [24, 25, 27, 28, 30, 31]
);
testCase("[BUG 2] Case-insensitive title { title: \"spirited away\" }",
    () => mapIds(search(smallList, { filter: { title: "spirited away" } }).data),
    [24]
);
testCase("[BUG 3] Genres substring { genres: \"sci\" }",
    () => mapIds(search(smallList, { filter: { genres: "sci" } }).data),
    [28]
);
testCase("[BUG 4] Duplicate values in AND { type: \"AND\", values: [\"Action\", \"Action\"] } on 1-genre anime",
    () => mapIds(search([{ id: 99, title: "Test", episodes: 1, score: 8, status: "completed", genres: ["Action"], year: 2020 }], {
        filter: { genres: { type: "AND", values: ["Action", "Fantasy"] } }
    }).data),
    []
);

testSummary();
