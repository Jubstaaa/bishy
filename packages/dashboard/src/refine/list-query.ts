import type { CrudFilter, CrudSort } from '@refinedev/core'

import type { ListOperation } from './resources'

type Query = Record<string, boolean | number | string>

const DEFAULT_PAGE_SIZE = 20
const MAX_PAGE_SIZE = 100
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/u
const DATE_BOUND = /Start|End/u
const START_OF_DAY = 'T00:00:00.000'
const END_OF_DAY = 'T23:59:59.999'

export function filterQuery(
    list: ListOperation,
    {
        filters = [],
        sorters = [],
    }: { filters?: CrudFilter[]; sorters?: CrudSort[] }
): Query {
    const query: Query = {}
    const [sorter] = sorters
    if (sorter) {
        query.SortBy = mapped(list.sorts, sorter.field, 'sort')
        query.IsDescending = sorter.order === 'desc'
    }
    for (const filter of filters) {
        if (!('field' in filter) || isBlank(filter.value)) continue
        const param = mapped(list.filters, filter.field, 'filter')
        query[param] = toQueryValue(
            param,
            filter.value as boolean | number | string
        )
    }
    return query
}

export function listQuery(
    list: ListOperation,
    {
        filters,
        pagination,
        sorters,
    }: {
        filters?: CrudFilter[]
        pagination?: { currentPage?: number; pageSize?: number }
        sorters?: CrudSort[]
    }
): Query {
    return {
        PageIndex: pagination?.currentPage ?? 1,
        PageSize: Math.min(
            pagination?.pageSize ?? DEFAULT_PAGE_SIZE,
            MAX_PAGE_SIZE
        ),
        ...filterQuery(list, { filters, sorters }),
    }
}

function isBlank(value: unknown): boolean {
    return value === undefined || value === null || value === ''
}

function mapped(
    map: Record<string, string> | undefined,
    field: string,
    kind: string
): string {
    const param = map?.[field]
    if (!param) throw new Error(`No ${kind} parameter mapped for "${field}"`)
    return param
}

function toQueryValue(
    param: string,
    value: boolean | number | string
): boolean | number | string {
    const bound = param.endsWith('Date')
        ? DATE_BOUND.exec(param)?.[0]
        : undefined
    if (!bound || typeof value !== 'string' || !DATE_ONLY.test(value))
        return value
    return new Date(
        `${value}${bound === 'Start' ? START_OF_DAY : END_OF_DAY}`
    ).toISOString()
}
