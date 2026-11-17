
/**
 *
 * @param {string | number | undefined} value
 * @param {string | number | undefined} term
 * @returns {boolean}
 */
export function isSubstring(value, term) {
    return Boolean(value?.toString().toLowerCase().trim().includes(term?.toString().toLowerCase().trim()));
}

/**
 *
 * @param {*} value
 * @returns {boolean}
 */
export function isNumber(value) {
    return typeof value === "number" && !Number.isNaN(value);
}

/**
 *
 * @param {*} value
 * @returns {boolean}
 */
export function isDefinedString(value) {
    return typeof value === "string" && value;
}

/**
 *
 * @param {*} value
 * @returns {boolean}
 */
export function isOnlyObject(value) {
    return typeof value === "object" && !Array.isArray(value);
}

/**
 *
 * @param {*} value
 * @returns {boolean}
 */
export function isNone(value) {
    return value === undefined || value === null;
}


