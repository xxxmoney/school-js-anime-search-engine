
export function mapIds(list, sort = true) {
    return list.map(item => item.id).toSorted((a, b) => sort ? a - b : 0);
}
