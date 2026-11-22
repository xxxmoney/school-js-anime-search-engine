import { testCase, testSummary } from "../src/tests/utils.mjs";
import { data as rawData } from "../src/data.mjs";
import { sanitize, search, summarize } from "./Milota.js";

console.debug = () => {};
console.log("=== [Milota.test.mjs] ===");

const clean = sanitize(structuredClone(rawData));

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
    return (list || []).map(item => item.id).toSorted((a, b) => a - b);
}

testCase("[PASS] Title substring { title: \"s\" }",
    () => mapIds(search(smallList, { filter: { title: "s" } }).data),
    [24, 25, 27, 28, 30, 31]
);

testCase("[BUG 1] Exact number falls into {min, max} else-branch: { year: 2022 } checks (2022).min and returns ALL completed anime!",
    () => mapIds(search(clean, { filter: { status: "completed", year: 2022 }, listing: { limit: 50 } }).data),
    [6, 28, 29]
);

testCase("[BUG 2] Exact score { score: 8.93 } falls into {min, max} else-branch and returns all 8 items instead of [27]!",
    () => mapIds(search(smallList, { filter: { score: 8.93 } }).data),
    [27]
);

testCase("[BUG 3] Case-sensitive animeValue.includes(allowedValue): lowercase [\"action\", \"fantasy\"] returns []!",
    () => mapIds(search(smallList, { filter: { genres: ["action", "fantasy"] } }).data),
    [25, 28, 30, 31]
);

testCase("[BUG 4] Cache poisoning when two different lists use same filter: search(clean, {}) then search(smallList, {})",
    () => {
        search(clean, { filter: { status: "completed" } });
        return mapIds(search(smallList, { filter: { status: "completed" } }).data);
    },
    [24, 25, 26, 27, 28, 29, 30, 31]
);

testSummary();
