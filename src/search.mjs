import {isSubstring} from "./helpers.mjs";

const FIELDS = ["title", "episodes", "score", "status", "genres", "year"];

/**
 * @param {Array} list - Data
 * @param {Object} query - Query object
 * @returns {Object} - OUtput object
 */
export function search(list, query = {}) {
    // TODO: validation of query - maybe self-made schema validation?
    // TODO: prolly mode defined js-doc?

    const filtered = list.filter(item => satisfiesFilterItem(item, query.filter));

    // TODO: sort
    // TODO: paging

    // TODO: output object
    return {
        data: filtered,
        total: null,
        page: null,
        limit: null,
        totalPages: null
    };
}

function satisfiesFilterItem(item, filter) {
    console.debug(`Checking item: ${JSON.stringify(item)} against filter: ${JSON.stringify(filter)}`);

    for (const field of FIELDS) {
        const isFieldSatisfied = satisfiesField(item, field, filter);
        console.debug(`Item satisfies filter for field '${field}': ${isFieldSatisfied}`);

        if (!isFieldSatisfied) {
            return false;
        }
    }

    return true;
}

function satisfiesField(item, field, filter) {
    const fieldValue = item[field];
    const fieldFilter = filter[field];
    console.debug(`Filtering field '${field}' with filter: '${JSON.stringify(filter)}'`);

    if (!Array.isArray(fieldValue)) {
        return satisfiesFilterSimple(fieldValue, fieldFilter) && satisfiesFilterList(fieldValue, fieldFilter);
    }

    return satisfiesFilterComplex(fieldValue, fieldFilter) &&
        fieldValue.some(value => satisfiesFilterSimple(value, fieldFilter) && satisfiesFilterList(value, fieldFilter));
}

function satisfiesFilterList(fieldValue, fieldFilter) {
    if (Array.isArray(fieldFilter)) {
        console.debug(`Using array filter`);

        return fieldFilter.some(item => satisfiesFilterSimple(fieldValue, item));
    }

    return true;
}

function satisfiesFilterSimple(fieldValue, fieldFilter) {
    if (typeof fieldFilter === "string") {
        const matches = isSubstring(fieldValue, fieldFilter);
        console.debug(`Using string filter: '${fieldFilter}':'${fieldValue}' => ${matches}`);

        return matches;
    }
    else if (typeof fieldFilter === "number") {
        const matches = fieldValue === fieldFilter;
        console.debug(`Using number filter: '${fieldFilter}':'${fieldValue}' => ${matches}`);

        return matches;
    }
    else if (typeof fieldFilter === "object" && (fieldFilter.min || fieldFilter.max)) {
        const matches = (!fieldFilter.min || fieldValue >= fieldFilter.min) && (!fieldFilter.max || fieldValue <= fieldFilter.max);
        console.debug(`Using object number filter: '${fieldFilter.min || ""}-${fieldFilter.max || ""}':'${fieldValue}' => ${matches}`);

        return matches;
    }

    return true;
}

function satisfiesFilterComplex(fieldValues, fieldFilter) {
    if (typeof fieldFilter === "object" && fieldFilter.type && fieldFilter.values) {
        const type = fieldFilter.type.toLowerCase().trim();
        const filters = fieldFilter.values.map(value => value.toLowerCase().trim());
        const valuesFormatted = fieldValues.map(value => value.toLowerCase().trim());
        if (type === "and") {
            const matches = filters.every(value => valuesFormatted.some(formatted => isSubstring(formatted, value)));
            console.debug(`Using object AND filter: '${JSON.stringify(filters)}':'${JSON.stringify(valuesFormatted)}' => ${matches}`);

            return matches;
        }
        else if (type === "or") {
            const matches = filters.some(value => valuesFormatted.some(formatted => isSubstring(formatted, value)));
            console.debug(`Using object OR filter: '${JSON.stringify(filters)}':'${JSON.stringify(valuesFormatted)}' => ${matches}`);

            return matches;
        }
    }

    return true;
}

