
/**
 *
 * @param {string | number | undefined} value
 * @param {string | number | undefined} term
 * @returns {boolean}
 */
export function isSubstring(value, term) {
    return Boolean(value?.toString().toLowerCase().trim().includes(term?.toString().toLowerCase().trim()));
}
