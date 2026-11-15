
const FIELDS = ["title", "episodes", "score", "status", "genres", "year"];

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
            status: item.status.toLowerCase(),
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

/**
 * @param {Array} list - Data
 * @param {Object} query - Query objekt pro filtraci
 * @returns {Object} - Objekt s novým pole vyhovujících - viz struktura níž
 */
export function search(list, query = {}) {
    // TODO: validation of query

    const filtered = list.filter(item => satisfiesQueryFilter(item, query));

    // TODO: sort
    // TODO: paging

    return filtered;
}
function satisfiesQueryFilter(item, query) {
    console.debug(`Checking item: ${JSON.stringify(item)} against query: ${JSON.stringify(query)}`);

    for (const field of FIELDS) {
        const satisfiesField = satisfiesQueryFilterField(item, field, query);
        console.debug(`Item satisfies filter for field '${field}': ${satisfiesField}`);

        if (!satisfiesField) {
            return false;
        }
    }

    return true;
}
function satisfiesQueryFilterField(item, field, query) {
    console.debug(`Filtering field '${field}' with filter: '${JSON.stringify(query.filter)}'`);

    if (!Array.isArray(item[field])) {
        return satisfiesQueryFilterFieldValue(item, field, query);
    }

    return satisfiesQueryFilterArray(item, field, query) &&
        item[field].some(value => satisfiesQueryFilterFieldValue({ ...item, [field]: value }, field, query));
}
function satisfiesQueryFilterFieldValue(item, field, query) {
    const filter = query.filter[field];

    console.debug(`Item value is single value`);

    if (typeof filter === "string") {
        console.debug(`Using string filter`);

        return item[field].toLowerCase().includes(filter.toLowerCase());
    }
    else if (typeof filter === "number" && !isFieldArray) {
        console.debug(`Using number filter`);

        return item[field] === filter;
    }
    else if (Array.isArray(filter)) {
        console.debug(`Using array filter`);

        return filter.some(value => item[field].toLowerCase().trim() === value.toLowerCase().trim());
    }
    else if (typeof filter === "object" && (filter.min || filter.max)) {
        console.debug(`Using object number filter`);

        return (!filter.min || item[field] >= filter.min) && (!filter.max || item[field] <= filter.max);
    }

    return true;
}
function satisfiesQueryFilterArray(item, field, query) {
    const filter = query.filter[field];

    console.debug(`Item value is array`);

    if (typeof filter === "object" && filter.type && filter.values) {
        console.debug(`Using object string filter`);

        const type = filter.type.toLowerCase().trim();
        const values = filter.values.map(value => value.toLowerCase().trim());
        const fieldValues = item[field].map(value => value.toLowerCase().trim());
        if (type === "and") {
            console.debug(`Using array AND filter`);

            return values.every(value => fieldValues.includes(value));
        }
        else if (type === "or") {
            console.debug(`Using array OR filter`);

            return values.some(value => fieldValues.includes(value));
        }
    }

    return true;
}


/**
 * @param {Array} list - Data
 * @param {Object} query - Query objekt pro filtraci
 * @returns {Object} - Statistiky - minimálně 5 různých vlastností - nechám
 strukturu na vás
 */
function summarize(list, query = {}) {

    // TODO
}

