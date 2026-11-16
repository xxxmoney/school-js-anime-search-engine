import {RawData, Data} from "./types.mjs";

/**
 * @param {Array<RawData>} rawList - Raw data with inconsistencies
 * @returns {Array<Data>} - Očištěná data (ať se s nimi dá dobře pracovat)
 */
export function sanitize(rawList) {
    // TODO: validation rawList?

    return rawList
        .map(item => ({
            id: Number.parseInt(item.id, 10) || null,
            title: item.title?.trim() || null,
            episodes: Number.parseInt(item.episodes, 10) || null,
            score: Number.parseFloat(item.score) || null,
            status: item.status?.toLowerCase()?.trim() || null,
            genres: Array.isArray(item.genres) ? item.genres : null,
            year: Number.parseInt(item.year, 10) || null
        }))
        .filter(item =>
            item.id !== null &&
            item.title !== null &&
            item.episodes !== null &&
            item.score !== null &&
            item.status !== null &&
            item.genres !== null
        );
}
