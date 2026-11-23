
export function mapIds(list) {
    return list.map(item => item.id).toSorted((a, b) => a - b);
}
