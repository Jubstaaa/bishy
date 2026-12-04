import type { Table } from '@tanstack/react-table'

import type { ListOperation } from './resources'

import { filterQuery } from './list-query'

export function tableQuery<T>(list: ListOperation, table: Table<T>) {
    const { columnFilters, sorting } = table.getState()
    return filterQuery(list, {
        filters: columnFilters.map(({ id, value }) => ({
            field: id,
            operator: 'eq',
            value,
        })),
        sorters: sorting.map(({ desc, id }) => ({
            field: id,
            order: desc ? 'desc' : 'asc',
        })),
    })
}
