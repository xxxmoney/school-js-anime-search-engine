import {Data, Query, Summary, SummaryField} from "./types.mjs";

/**
 * @param {Array<Data>} list - Data
 * @param {Query} query - Query object
 * @returns {Summary} - Output object
 */
export function summarize(list, query = {}) {
    /** @type {Map<string, number>} */
    const scores = new Map();
    /** @type {Map<string, number>} */
    const statuses = new Map();
    /** @type {Map<string, number>} */
    const years = new Map();

    for (const item of list) {
        const score = Math.floor(item.score);
        scores[score] = (scores[score] || 0) + 1;
        statuses[item.status] = (statuses[item.status] || 0) + 1;
        years[item.year] = (years[item.year] || 0) + 1;
    }

    return {
        total: list.length,
        scores: mapToFields(scores),
        statuses: mapToFields(statuses),
        years: mapToFields(years),
    };
}

/**
 * Maps a Map to an array of objects with value and count
 *
 * @param {Map<string, number>} map - The map to convert
 * @returns Array.<SummaryField>
 */
function mapToFields(map) {
    const summaries = Object.entries(map)
        .map(([value, count]) => ({value, count}))
        .toSorted((a, b) => a.count - b.count);

    return {
        min: summaries[0] || { value: null, count: 0 },
        max: summaries[summaries.length - 1] || { value: null, count: 0 }
    }
}

