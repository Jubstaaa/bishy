import type { BaseRecord } from '@refinedev/core'
import type { ColumnDef } from '@tanstack/react-table'

import { useTable } from '@refinedev/react-table'

import type { DataTableProps } from '../components/data-table'

const DEFAULT_PAGE_SIZE = 20

export function useDataTable<T extends BaseRecord>({
    columns,
    permanentFilters,
    resource,
}: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- TanStack Table types column arrays that mix value types with any
    columns: ColumnDef<T, any>[]
    permanentFilters?: { field: string; value: string }[]
    resource: string
}): Pick<
    DataTableProps<T>,
    'error' | 'isError' | 'isLoading' | 'onRetry' | 'table' | 'total'
> {
    const filterOnlyIds = columns
        .filter(column => column.meta?.filterOnly === true)
        .map(column => column.id ?? '')
    const {
        reactTable,
        refineCore: { tableQuery },
    } = useTable<T>({
        columns,
        initialState: {
            columnVisibility: Object.fromEntries(
                filterOnlyIds.map(id => [id, false])
            ),
        },
        refineCoreProps: {
            errorNotification: false,
            filters: {
                permanent: (permanentFilters ?? []).map(filter => ({
                    ...filter,
                    operator: 'eq' as const,
                })),
            },
            pagination: { currentPage: 1, pageSize: DEFAULT_PAGE_SIZE },
            resource,
        },
    })
    return {
        error: tableQuery.error,
        isError: tableQuery.isError,
        isLoading: tableQuery.isLoading,
        onRetry: () => {
            void tableQuery.refetch()
        },
        table: reactTable,
        total: tableQuery.data?.total ?? 0,
    }
}
