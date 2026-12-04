export type PageItem = 'end-ellipsis' | 'start-ellipsis' | number

const MAX_VISIBLE = 7

const range = (start: number, end: number): number[] =>
    Array.from({ length: end - start + 1 }, (_, index) => start + index)

export const getPageItems = (page: number, total: number): PageItem[] => {
    if (total <= MAX_VISIBLE) return range(1, total)
    if (page <= 4) return [...range(1, 5), 'end-ellipsis', total]
    if (page >= total - 3) {
        return [1, 'start-ellipsis', ...range(total - 4, total)]
    }

    return [
        1,
        'start-ellipsis',
        ...range(page - 1, page + 1),
        'end-ellipsis',
        total,
    ]
}
