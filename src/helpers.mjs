
export function isSubstring(value, term) {
    return value?.toString().toLowerCase().trim().includes(term?.toString().toLowerCase().trim());
}
