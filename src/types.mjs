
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

export class FilterNumberRange {
    /** @type {number|undefined} */
    min;
    /** @type {number|undefined} */
    max;
}

export class FilterComplex {
    /** @type {string|undefined} */
    type;
    /** @type {Array<string|number>|undefined} */
    values;
}

/**
 * @extends {Record<string, Filter>}
 */
export class FilterByField {}

/** @type {string|number|FilterNumberRange|FilterComplex} */
export class Filter {}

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

export class Query {
    /** @type {FilterByField|undefined} */
    filter;
    /** @type {Sort|undefined} */
    sort;
    /** @type {Listing|undefined} */
    listing;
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
}