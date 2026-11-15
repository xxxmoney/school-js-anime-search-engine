
const FIELDS = ["title", "episodes", "score", "status", "genres", "year"];

/**
 * @param {Array} list - Data
 * @param {Object} query - Query objekt pro filtraci
 * @returns {Object} - Objekt s novým pole vyhovujících - viz struktura níž
 */
export function search(list, query = {}) {
    // TODO: validation of query - maybe self-made schema validation?
    // TODO: prolly mode defined js-doc?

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
    const filter = query.filter[field];
    console.debug(`Filtering field '${field}' with filter: '${JSON.stringify(filter)}'`);

    if (!Array.isArray(item[field])) {
        return satisfiesQueryFilterFieldValue(item[field], filter);
    }

    return satisfiesQueryFilterArray(item[field], filter) &&
        item[field].some(value => satisfiesQueryFilterFieldValue(value, filter));
}

function satisfiesQueryFilterFieldValue(value, filter) {
    console.debug(`Item value is single value`);

    if (typeof filter === "string") {
        console.debug(`Using string filter`);

        return value.toLowerCase().includes(filter.toLowerCase());
    }
    else if (typeof filter === "number") {
        console.debug(`Using number filter`);

        return value === filter;
    }
    else if (Array.isArray(filter)) {
        console.debug(`Using array filter`);

        return filter.some(item => value.toLowerCase().trim().includes(item.toLowerCase().trim()));
    }
    else if (typeof filter === "object" && (filter.min || filter.max)) {
        console.debug(`Using object number filter`);

        return (!filter.min || value >= filter.min) && (!filter.max || value <= filter.max);
    }

    return true;
}

function satisfiesQueryFilterArray(values, filter) {
    console.debug(`Item value is array`);

    if (typeof filter === "object" && filter.type && filter.values) {
        console.debug(`Using object string filter`);

        const type = filter.type.toLowerCase().trim();
        const filters = filter.values.map(value => value.toLowerCase().trim());
        const valuesFormatted = values.map(value => value.toLowerCase().trim());
        if (type === "and") {
            console.debug(`Using array AND filter`);

            // TODO: prolly support substring match
            return filters.every(value => valuesFormatted.includes(value));
        }
        else if (type === "or") {
            console.debug(`Using array OR filter`);

            // TODO: prolly support substring match
            return filters.some(value => valuesFormatted.includes(value));
        }
    }

    return true;
}

