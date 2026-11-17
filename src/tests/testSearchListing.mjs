import {testCase} from "./utils.mjs";
import {search} from "../search.mjs";

export function testSearchListing() {
    console.debug = () => {}; // Disable debug log
    console.log("[testSearchListing]");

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

    testCase("List 2 first page",
        () => mapDataList(search(list, { listing: { limit: 2, page: 1 } }).data),
        [24, 25]
    );
    testCase("List 2 second page",
        () => mapDataList(search(list, { listing: { limit: 2, page: 2 } }).data),
        [26, 27]
    );
    testCase("List 2 tenth page",
        () => mapDataList(search(list, { listing: { limit: 2, page: 10 } }).data),
        []
    );
    testCase("List 1 fifth page",
        () => mapDataList(search(list, { listing: { limit: 1, page: 5 } }).data),
        [28]
    );
    testCase("List all first page",
        () => mapDataList(search(list, { listing: { limit: list.length } }).data),
        [24, 25, 26, 27, 28, 29, 30, 31]
    );
    testCase("List all minus one second page",
        () => mapDataList(search(list, { listing: { limit: list.length - 1, page: 2 } }).data),
        [31]
    );
}
