import {search} from "./search.mjs";

// TODO: could also do the assert, etc - whole test case
function testCase(name, func, ids) {
    const filteredIds = func().map(item => item.id).toSorted((a, b) => a - b);
    console.log(name);
    console.log("Expected: ", ids);
    console.log("Actual: ", filteredIds);
    return JSON.stringify(filteredIds) === JSON.stringify(ids);
}

function testSearch() {
    console.debug = () => {}; // Disable debug log
    console.log("testSearch");

    const list = [
        { id: 24, title: "Spirited Away", episodes: 1, score: 8.77, status: "completed", genres: ["Adventure", "Award Winning", "Supernatural"], year: 2001 },
        { id: 25, title: "Princess Mononoke", episodes: 1, score: 8.66, status: "completed", genres: ["Action", "Adventure", "Fantasy"], year: 1997 },
        { id: 26, title: "Your Name.", episodes: 1, score: 8.84, status: "completed", genres: ["Drama", "Supernatural"], year: 2016 },
        { id: 27, title: "A Silent Voice", episodes: 1, score: 8.93, status: "completed", genres: ["Award Winning", "Drama"], year: 2016 },
        { id: 28, title: "Cyberpunk: Edgerunners", episodes: 10, score: 8.6, status: "COMPLETED", genres: ["Action", "Sci-Fi"], year: 2022 },
        { id: 29, title: "Bocchi the Rock!", episodes: 12, score: 8.8, status: "completed", genres: ["Comedy"], year: 2022 },
        { id: 30, title: "Frieren: Beyond Journey's End", episodes: 28, score: 9.32, status: "completed", genres: ["Adventure", "Drama", "Fantasy"], year: 2023 },
        { id: 31, title: "Solo Leveling", episodes: 12, score: 8.28, status: "completed", genres: ["Action", "Fantasy"], year: 2024 },
    ];

    console.assert(testCase("Title substring", () => search(list, { filter: { title: "s" } }).data, [24, 25, 27, 28, 30, 31]));
    console.assert(testCase("Title specific", () => search(list, { filter: { title: "spirited away" } }).data, [24]));
    console.assert(testCase("Score specific", () => search(list, { filter: { score: 8.93 } }).data, [27]));
    console.assert(testCase("Score specific", () => search(list, { filter: { score: 9 } }).data, []));
    console.assert(testCase("Score substring", () => search(list, { filter: { score: "9." } }).data, [30]));
    console.assert(testCase("Score min", () => search(list, { filter: { score: { min: 8.9 } } }).data, [27, 30]));
    console.assert(testCase("Score array", () => search(list, { filter: { score: [9] } }).data, []));
    console.assert(testCase("Genres array",() => search(list, { filter: { genres: ["action", "fantasy"] } }).data, [25, 28, 30, 31]));
    console.assert(testCase("Genres substring",() => search(list, { filter: { genres: "sci" } }).data, [28]));
    console.assert(testCase("Episodes min max",() => search(list, { filter: { episodes: { min: 12, max: 30 } } }).data, [29, 30, 31]));
    console.assert(testCase("Genres AND",() => search(list, { filter: { genres: { type: "AND", values: ["action", "fantasy"] } } }).data, [25, 31]));
    console.assert(testCase("Genres OR",() => search(list, { filter: { genres: { type: "OR", values: ["action", "fantasy"] } } }).data, [25, 28, 30, 31]));
}

testSearch();
