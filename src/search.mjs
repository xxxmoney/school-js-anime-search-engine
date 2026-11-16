import {isSubstring} from "./helpers.mjs";
import {Data, Result, Query, FilterByField} from "./types.mjs";
/** @typedef {import('./types.mjs').FilterNumber} */
/** @typedef {import('./types.mjs').FilterString} */
/** @typedef {import('./types.mjs').Field} */
import {validateQuery} from "./validation.mjs";
import {ValidationError} from "./errors.mjs";

const FIELD_NAMES = ["id", "title", "episodes", "score", "status", "genres", "year"];
/**
 * @type {Map<string, Array.<Data>>}
 */
const cacheListByQuery = new Map();

/**
 * Searches data against query object with caching - filtering, sorting, pagination
 *
 * @param {Array<Data>} list - Data
 * @param {Query} query - Query object
 * @returns {Result} - Output object
 */
export function search(list, query = {}) {
    const validations = validateQuery(list);
    if (validations.length > 0) {
        throw new ValidationError(validations);
    }
    // TODO: validation of query - maybe self-made schema validation?

    const queryJson = JSON.stringify(query).toLowerCase().trim();

    let filtered;
    if (cacheListByQuery.has(queryJson)) {
        console.debug(`Using cache for query: '${queryJson}'`);
        filtered = cacheListByQuery.get(queryJson);
    } else {
        console.debug(`Filtering list for query: '${queryJson}'`);
        filtered = filterList(list, query);
        cacheListByQuery.set(queryJson, filtered);
    }

    let listing;
    if (query.listing?.limit && query.listing?.page) {
        const startIndex = query.listing.limit * (query.listing.page - 1);
        const endIndex = startIndex + query.listing.limit;
        listing = filtered.slice(startIndex, endIndex);
    }

    return {
        data: listing ?? filtered,
        total: filtered.length,
        page: query.listing?.page ?? null,
        limit: query.listing?.limit ?? null,
        totalPages: query.listing?.limit ? Math.ceil(filtered.length / query.listing.limit) : null,
    };
}

/**
 * Filter list based on filtering, sorting, pagination
 *
 * @param {Array<Data>} list - Data
 * @param {Query} query - Query object
 * @returns {Array.<Data>} - Filtered data
 */
export function filterList(list, query = {}) {
    let filtered = list
        .filter(item => satisfiesFilterItem(item, query.filter ?? {}));

    if (query.sort?.by && query.sort?.order) {
        filtered = filtered.toSorted((a, b) => {
            if (a[query.sort.by] === b[query.sort.by]) {
                return 0; // No order change
            }

            const sorting = a[query.sort.by] < b[query.sort.by];
            if (query.sort.order === "asc") {
                return sorting ? -1 : 1;
            }
            else if (query.sort.order === "desc") {
                return sorting ? 1 : -1;
            }

            return 0; // No order change
        })
    }

    return filtered;
}

/**
 * Whether item satisfies the filter
 *
 * @param {Data} item - Data
 * @param {FilterByField} filter - Query object
 * @returns {boolean} - Output object
 */
function satisfiesFilterItem(item, filter) {
    console.debug(`Checking item: ${JSON.stringify(item)} against filter: ${JSON.stringify(filter)}`);

    for (const fieldName of FIELD_NAMES) {
        const isFieldSatisfied = satisfiesField(item, fieldName, filter);
        console.debug(`Item satisfies filter for field '${fieldName}': ${isFieldSatisfied}`);

        if (!isFieldSatisfied) {
            return false;
        }
    }

    return true;
}

/**
 * Whether item satisfies the filter for a specific field
 *
 * @param {Data} item
 * @param {string} fieldName
 * @param {FilterByField} filterByField
 * @returns {boolean}
 */
function satisfiesField(item, fieldName, filterByField) {
    const fieldValue = item[fieldName];
    const fieldFilter = filterByField[fieldName];
    console.debug(`Filtering field '${fieldName}' with filter: '${JSON.stringify(filterByField)}'`);

    if (!Array.isArray(fieldValue)) {
        return satisfiesFilterSimple(fieldValue, fieldFilter) && satisfiesFilterList(fieldValue, fieldFilter);
    }

    return satisfiesFilterComplex(fieldValue, fieldFilter) &&
        fieldValue.some(value => satisfiesFilterSimple(value, fieldFilter) && satisfiesFilterList(value, fieldFilter));
}

/**
 * Whether item value satisfies filter
 *
 * @param {Field} fieldValue
 * @param {FilterNumber|FilterString} fieldFilter
 * @returns {boolean}
 */
function satisfiesFilterList(fieldValue, fieldFilter) {
    if (Array.isArray(fieldFilter)) {
        console.debug(`Using array filter`);

        return fieldFilter.some(item => satisfiesFilterSimple(fieldValue, item));
    }

    return true;
}

/**
 * Whether item value satisfies simple filter
 *
 * @param {Field} fieldValue
 * @param {FilterNumber|FilterString} fieldFilter
 * @returns {boolean}
 */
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

/**
 * Whether item value satisfies complex filter
 *
 * @param {Field} fieldValues
 * @param {FilterNumber|FilterString} fieldFilter
 * @returns {boolean}
 */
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

