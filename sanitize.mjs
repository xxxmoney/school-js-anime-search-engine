
/**
 * @param {Array} rawList - Původní "špinavá" data ze serveru
 * @returns {Array} - Očištěná data (ať se s nimi dá dobře pracovat)
 */
export function sanitize(rawList) {
    // TODO: validation rawList?

    return rawList
        .map(item => ({
            id: Number.parseInt(item.id, 10) || null,
            title: item.title.trim(),
            episodes: Number.parseInt(item.episodes, 10) || null,
            score: Number.parseFloat(item.score) || null,
            status: item.status.toLowerCase().trim(),
            genres: Array.isArray(item.genres) ? item.genres : null,
            year: Number.parseInt(item.year, 10) || null
        }))
        .filter(item =>
            item.id &&
            item.title &&
            item.episodes &&
            item.score &&
            item.status &&
            item.genres &&
            item.title !== "Corrupted Entry"
        );
}
