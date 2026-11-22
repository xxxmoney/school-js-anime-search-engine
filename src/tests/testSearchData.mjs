import {testCase} from "./utils.mjs";
import {search} from "../search.mjs";
import {data} from "../data.mjs";
import {sanitize} from "../sanitize.mjs";

export function testSearchData() {
    console.debug = () => {}; // Disable debug log
    console.log("[testSearchData]");

    const list = sanitize(data);

    function mapDataList(list) {
        return list.map(item => item.id).toSorted((a, b) => a - b);
    }

    testCase("Status watching",
        () => mapDataList(search(list, { filter: { status: "watching" }, listing: { limit: list.length } }).data),
        [3, 10, 13, 32, 45, 46]
    );
    testCase("Score min 9",
        () => mapDataList(search(list, { filter: { score: { min: 9.0 } }, listing: { limit: list.length } }).data),
        [1, 8, 14, 15, 30]
    );
    testCase("Status completed year 2022",
        () => mapDataList(search(list, { filter: { status: "completed", year: 2022 }, listing: { limit: list.length } }).data),
        [6, 28, 29]
    );
    testCase("Genre racing",
        () => mapDataList(search(list, { filter: { genres: "racing" }, listing: { limit: list.length } }).data),
        [35, 36, 37]
    );
    testCase("Status watching or dropped",
        () => mapDataList(search(list, { filter: { status: ["watching", "dropped"] }, listing: { limit: list.length } }).data),
        [3, 5, 10, 12, 13, 32, 34, 37, 43, 45, 46]
    );
    testCase("Genres action AND fantasy",
        () => mapDataList(search(list, { filter: { genres: { type: "AND", values: ["action", "fantasy"] } }, listing: { limit: list.length } }).data),
        [1, 14, 25, 31, 38, 42, 46, 48]
    );
    testCase("Genres mecha OR racing",
        () => mapDataList(search(list, { filter: { genres: { type: "OR", values: ["mecha", "racing"] } }, listing: { limit: list.length } }).data),
        [16, 18, 35, 36, 37]
    );

}

