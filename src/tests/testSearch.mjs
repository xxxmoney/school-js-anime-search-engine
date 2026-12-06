import {testCase} from "./utils.mjs";
import {search} from "./tunnel.mjs";

export function testSearch() {
    console.debug = () => {}; // Disable debug log
    console.log("[testSearch]");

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

    function mapDataList(list) {
        return list.map(item => item.id).toSorted((a, b) => a - b);
    }

    testCase("Title substring",
        () => mapDataList(search(list, { filter: { title: "s" }, listing: { limit: list.length } }).data),
        [24, 25, 27, 28, 30, 31]
    );
    testCase("Title specific",
        () => mapDataList(search(list,
            { filter: { title: "spirited away" }, listing: { limit: list.length }  }).data),
        [24]
    );
    testCase("Score specific",
        () => mapDataList(search(list, { filter: { score: 8.93 }, listing: { limit: list.length }  }).data),
        [27]
    );
    testCase("Score specific",
        () => mapDataList(search(list, { filter: { score: 9 }, listing: { limit: list.length }  }).data),
        []
    );
    testCase("Score min",
        () => mapDataList(search(list, { filter: { score: { min: 8.9 }, listing: { limit: list.length }  } }).data),
        [27, 30]
    );
    testCase("Score array",
        () => mapDataList(search(list, { filter: { score: [9] }, listing: { limit: list.length }  }).data),
        []
    );
    testCase("Genres array",
        () => mapDataList(search(list, { filter: { genres: ["action", "fantasy"] }, listing: { limit: list.length }  }).data),
        [25, 28, 30, 31]
    );
    testCase("Genres substring",
        () => mapDataList(search(list, { filter: { genres: "sci" }, listing: { limit: list.length }  }).data),
        [28]
    );
    testCase("Episodes min max",() =>
        mapDataList(search(list, { filter: { episodes: { min: 12, max: 30 }, listing: { limit: list.length }  } }).data),
        [29, 30, 31]
    );
    testCase("Genres AND",() =>
        mapDataList(search(list, { filter: { genres: { type: "AND", values: ["action", "fantasy"] }, listing: { limit: list.length }  } }).data),
        [25, 31]
    );
    testCase("Genres OR",
        () => mapDataList(search(list, { filter: { genres: { type: "OR", values: ["action", "fantasy"] } }, listing: { limit: list.length }  }).data),
        [25, 28, 30, 31]
    );
    testCase("Scores OR",
        () => mapDataList(search(list, { filter: { score: { type: "OR", values: [8.93, 8.6] } }, listing: { limit: list.length }  }).data),
        [27, 28]
    );
    testCase("Scores AND",
        () => mapDataList(search(list, { filter: { score: { type: "AND", values: [8.93, 8.6] } }, listing: { limit: list.length }  }).data),
        []
    );
}

