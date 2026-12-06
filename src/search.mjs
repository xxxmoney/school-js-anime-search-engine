import {isObject, isSubstring} from "./helpers.mjs";
import {Data, Result, Query, FilterByField} from "./types.mjs";
/** @import { FieldValue, FieldArray, FilterNumber, FilterString } from "./types.mjs" */
import {validateQuery} from "./validate.mjs";
import {ValidationError} from "./errors.mjs";
import {DEFAULT_LIMIT, DEFAULT_PAGE} from "./constants.mjs";

const FIELD_NAMES = Object.keys(new Data());
/**
 * Filtered data is cached by serialized filter
 * Which are then also cached by data list reference - in cases different lists are used - as not to poison the cache
 *
 * @type {WeakMap<Array.<Data>, Map<string, Array.<Data>>>}
 * */
const cachesByQueryByDataList = new WeakMap();

/**
 * Searches data against query object with caching - filtering, sorting, pagination
 *
 * @param {Array<Data>} list - Data
 * @param {Query} query - Query object
 * @returns {Result} - Output object
 */
export function search(list, query = {}) {
    const validations = validateQuery(query);
    if (validations.length > 0) {
        throw new ValidationError(...validations);
    }

    const queryJson = JSON.stringify(query).toLowerCase().trim();

    if (!cachesByQueryByDataList.has(list)) {
        cachesByQueryByDataList.set(list, new Map());
    }

    let filtered;
    const cacheByQuery = cachesByQueryByDataList.get(list);
    if (cacheByQuery.has(queryJson)) {
        console.debug(`Using cache for query: '${queryJson}'`);
        filtered = cacheByQuery.get(queryJson);
    } else {
        console.debug(`Filtering list for query: '${queryJson}'`);
        filtered = filterList(list, query);
        cacheByQuery.set(queryJson, filtered);
    }

    const limit = query.listing?.limit ?? DEFAULT_LIMIT;
    const page = query.listing?.page ?? DEFAULT_PAGE;
    const startIndex = limit * (page - 1);
    const endIndex = startIndex + limit;
    const listing = filtered.slice(startIndex, endIndex);

    return {
        data: listing,
        total: filtered.length,
        page: query.listing?.page ?? null,
        limit: query.listing?.limit ?? null,
        totalPages: query.listing?.limit ? Math.ceil(filtered.length / limit) : null,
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
        const order = query.sort.order.toLowerCase();

        filtered = filtered.toSorted((a, b) => {
            if (a[query.sort.by] === b[query.sort.by]) {
                return 0; // No order change
            }

            const sorting = a[query.sort.by] < b[query.sort.by];
            if (order === "asc") {
                return sorting ? -1 : 1;
            }
            else if (order === "desc") {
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
        return satisfiesFilterComplex([fieldValue], fieldFilter) && satisfiesFilterSimple(fieldValue, fieldFilter) && satisfiesFilterList(fieldValue, fieldFilter);
    }

    return satisfiesFilterComplex(fieldValue, fieldFilter) &&
        fieldValue.some(value => satisfiesFilterSimple(value, fieldFilter) && satisfiesFilterList(value, fieldFilter));
}

/**
 * Whether item value satisfies filter
 *
 * @param {FieldValue} fieldValue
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
 * @param {FieldValue} fieldValue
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
    else if (isObject(fieldFilter) && (fieldFilter.min || fieldFilter.max)) {
        const matches = (!fieldFilter.min || fieldValue >= fieldFilter.min) && (!fieldFilter.max || fieldValue <= fieldFilter.max);
        console.debug(`Using object number filter: '${fieldFilter.min || ""}-${fieldFilter.max || ""}':'${fieldValue}' => ${matches}`);

        return matches;
    }

    return true;
}

/**
 * Whether item value satisfies complex filter
 *
 * @param {FieldArray} fieldValues
 * @param {FilterNumber|FilterString} fieldFilter
 * @returns {boolean}
 */
function satisfiesFilterComplex(fieldValues, fieldFilter) {
    if (isObject(fieldFilter) && fieldFilter.type && fieldFilter.values) {
        const type = fieldFilter.type.toLowerCase().trim();

        if (type === "and") {
            const matches = fieldFilter.values.every(fieldFilterValue => fieldValues.some(fieldValue => satisfiesFilterSimple(fieldValue, fieldFilterValue)));
            console.debug(`Using object AND filter: '${JSON.stringify(fieldFilter.values)}':'${JSON.stringify(fieldValues)}' => ${matches}`);

            return matches;
        }
        else if (type === "or") {
            const matches = fieldFilter.values.some(fieldFilterValue => fieldValues.some(formatted => satisfiesFilterSimple(formatted, fieldFilterValue)));
            console.debug(`Using object OR filter: '${JSON.stringify(fieldFilter.values)}':'${JSON.stringify(fieldValues)}' => ${matches}`);

            return matches;
        }
    }

    return true;
}

