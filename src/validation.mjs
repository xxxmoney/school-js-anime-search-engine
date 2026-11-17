import {Query, FilterByField, Sort, Listing, Validation, FilterRangeNumber, FilterComplexNumber, FilterComplexString} from "./types.mjs";
import {isDefinedString, isNone, isNumber, isOnlyObject} from "./helpers.mjs";
/** @import { FilterNumber, FilterString } from "./types.mjs" */

/**
 *
 * @param {Query} query
 * @returns {Array<Validation>}
 */
export function validateQuery(query) {
    if (isNone(query)) {
        return [];
    }

    console.debug("Validating query: ", query)

    /** @type {Array<Validation>} */
    const validations = [];

    const filter = validateFilter(query.filter);
    if (filter.length > 0) {
        validations.push({ identifier: "filter", validations: filter });
    }
    const sort = validateSort(query.sort);
    if (sort.length > 0) {
        validations.push({ identifier: "sort", validations: sort });
    }
    const listing = validateListing(query.listing);
    if (listing.length > 0) {
        validations.push({ identifier: "listing", validations: listing });
    }

    return validations;
}

/**
 *
 * @param {Sort} sort
 */
function validateSort(sort) {
    if (isNone(sort)) {
        return [];
    }

    console.debug("Validating sort: ", sort)

    /** @type {Array<string>} */
    const validations = [];

    console.debug("Validating by")
    if (!isNone(sort.by) && !isDefinedString(sort.by)) {
        validations.push("by");
    }
    console.debug("Validating order")
    if (!isNone(sort.order) && !isDefinedString(sort.order)) {
        validations.push("order");
    }

    return validations;
}

/**
 *
 * @param {Listing} listing
 */
function validateListing(listing) {
    if (isNone(listing)) {
        return [];
    }

    console.debug("Validating listing: ", listing)

    /** @type {Array<string>} */
    const validations = [];

    console.debug("Validating page")
    if (!isNone(listing.page) && !isNumber(listing.page)) {
        validations.push("page");
    }
    console.debug("Validating limit")
    if (!isNone(listing.limit) && !isNumber(listing.limit)) {
        validations.push("limit");
    }

    return validations;
}

/**
 *
 * @param {FilterByField} filter
 * @returns {Array<string>}
 */
function validateFilter(filter) {
    if (isNone(filter)) {
        return [];
    }

    console.debug("Validating filter: ", filter)

    /** @type {Array<string>} */
    const validations = [];

    console.debug("Validating id")
    if (!isNone(filter.id) && !validateFilterNumber(filter.id)) {
        validations.push("id");
    }
    console.debug("Validating title")
    if (!isNone(filter.title) && !validateFilterString(filter.title)) {
        validations.push("title");
    }
    console.debug("Validating episodes")
    if (!isNone(filter.episodes) && !validateFilterNumber(filter.episodes)) {
        validations.push("episodes");
    }
    console.debug("Validating score")
    if (!isNone(filter.score) && !validateFilterNumber(filter.score)) {
        validations.push("score");
    }
    console.debug("Validating status")
    if (!isNone(filter.status) && !validateFilterString(filter.status)) {
        validations.push("status");
    }
    console.debug("Validating type")
    if (!isNone(filter.genres) && !validateFilterString(filter.genres)) {
        validations.push("genres");
    }
    console.debug("Validating type")
    if (!isNone(filter.year) && !validateFilterString(filter.year)) {
        validations.push("year");
    }

    return validations;
}

/**
 *
 * @param {FilterNumber} fieldFilter
 * @return {boolean}
 */
function validateFilterNumber(fieldFilter) {
    return typeof fieldFilter === "number" ||
        (Array.isArray(fieldFilter) && fieldFilter.every(value => validateFilterNumber(value))) ||
        validateFilterRangeNumber(fieldFilter) || validateFilterComplexNumber(fieldFilter);
}
/**
 *
 * @param {FilterRangeNumber} fieldFilter
 * @return {boolean}
 */
function validateFilterRangeNumber(fieldFilter) {
    return isOnlyObject(fieldFilter) && !Array.isArray(fieldFilter) &&
        (!isNone(fieldFilter.min) || !isNone(fieldFilter.max)) &&
        (isNone(fieldFilter.min) || isNumber(fieldFilter.min)) && (isNone(fieldFilter.max) || isNumber(fieldFilter.max));
}
/**
 *
 * @param {FilterComplexNumber} fieldFilter
 * @return {boolean}
 */
function validateFilterComplexNumber(fieldFilter) {
    return isOnlyObject(fieldFilter) &&
        (isDefinedString(fieldFilter.type) && fieldFilter.values?.every(value => isNumber(value)));
}
/**
 *
 * @param {FilterString} fieldFilter
 * @return {boolean}
 */
function validateFilterString(fieldFilter){
    return isDefinedString(fieldFilter) ||
        (Array.isArray(fieldFilter) && fieldFilter.every(value => validateFilterString(value))) ||
        validateFilterComplexString(fieldFilter);
}
/**
 *
 * @param {FilterComplexString} fieldFilter
 * @return {boolean}
 */
function validateFilterComplexString(fieldFilter) {
    return isOnlyObject(fieldFilter) &&
        (isDefinedString(fieldFilter.type) && fieldFilter.values?.every(value => isDefinedString(value)));
}
