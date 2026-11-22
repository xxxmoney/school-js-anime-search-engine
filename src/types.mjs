
export class Validation {
    /** @type {number|string} */
    identifier

    /** @type {Array.<string|Validation>} */
    validations;
}

export class RawData {
    /** @type {number|string|undefined} */
    id;
    /** @type {string|undefined} */
    title;
    /** @type {number|string|undefined} */
    episodes;
    /** @type {number|string|undefined} */
    score;
    /** @type {string|undefined} */
    status;
    /** @type {Array.<string>|undefined} */
    genres;
    /** @type {number|string|undefined} */
    year;
}

/**
 * @typedef {Array.<string>|Array.<number>|undefined} FieldArray
 * @typedef {number|string|undefined} FieldValue
 */

export class Data {
    /** @type {number} */
    id;
    /** @type {string} */
    title;
    /** @type {number} */
    episodes;
    /** @type {number} */
    score;
    /** @type {string} */
    status;
    /** @type {Array.<string>} */
    genres;
    /** @type {number} */
    year;
}

export class Query {
    /** @type {FilterByField|undefined} */
    filter;
    /** @type {Sort|undefined} */
    sort;
    /** @type {Listing|undefined} */
    listing;
}

export class Sort {
    /** @type {string|undefined} */
    by;
    /** @type {string|undefined} */
    order;
}

export class Listing {
    /** @type {number|undefined} */
    limit;
    /** @type {number|undefined} */
    page;
}

/**
 * @typedef {number|Array.<number>|FilterRangeNumber|FilterComplexNumber|undefined} FilterNumber
 */
/**
 * @typedef {string|Array.<string>|FilterComplexString|undefined} FilterString
 */

export class FilterByField {
    /** @type {FilterNumber} */
    id;
    /** @type {FilterString} */
    title;
    /** @type {FilterString} */
    episodes;
    /** @type {FilterNumber} */
    score;
    /** @type {FilterString} */
    status;
    /** @type {FilterString} */
    genres;
    /** @type {FilterNumber} */
    year;
}

export class FilterRangeNumber {
    /** @type {number|undefined} */
    min;
    /** @type {number|undefined} */
    max;
}

export class FilterComplexString {
    /** @type {string|undefined} */
    type;
    /** @type {Array<string|number>|undefined} */
    values;
}
export class FilterComplexNumber{
    /** @type {string|undefined} */
    type;
    /** @type {Array<number>|undefined} */
    values;
}

export class Result {
    /** @type {Array.<Data>} */
    data;
    /** @type {number} */
    total;
    /** @type {number|undefined} */
    page;
    /** @type {number|undefined} */
    limit;
    /** @type {number|undefined} */
    totalPages;
}

export class Summary {
    /** @type {number} */
    total;
    /** @type {SummaryFields} */
    scores;
    /** @type {SummaryFields} */
    statuses;
    /** @type {SummaryFields} */
    years;
}

export class SummaryField {
    /** @type {string|number} */
    value;
    /** @type {number} */
    count;
}

export class SummaryFields {
    /** @type {SummaryField} */
    min;
    /** @type {SummaryField} */
    max;
}
