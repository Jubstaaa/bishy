import type { QueryKey, UseQueryOptions } from '@tanstack/react-query'
import type {
    ColumnDef,
    ColumnFiltersState,
    OnChangeFn,
    PaginationState,
} from '@tanstack/react-table'

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { useState } from 'react'

import type { DataTableProps } from './components/data-table'

const DEFAULT_PAGE_SIZE = 20

export interface QueryTableParams {
    filters: Record<string, unknown>
    pageIndex: number
    pageSize: number
}

interface Page<T> {
    itemCount: number
    items: T[]
}

export function useQueryTable<
    TItem,
    TPage extends Page<TItem>,
    TKey extends QueryKey,
>({
    columns,
    createQuery,
}: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- TanStack Table types column arrays that mix value types with any
    columns: ColumnDef<TItem, any>[]
    createQuery: (
        params: QueryTableParams
    ) => UseQueryOptions<TPage, unknown, TPage, TKey>
}): Pick<
    DataTableProps<TItem>,
    'error' | 'isError' | 'isLoading' | 'onRetry' | 'table' | 'total'
> {
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: DEFAULT_PAGE_SIZE,
    })
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
    const query = useQuery({
        ...createQuery({
            filters: Object.fromEntries(
                columnFilters.map(({ id, value }) => [id, value])
            ),
            pageIndex: pagination.pageIndex + 1,
            pageSize: pagination.pageSize,
        }),
        placeholderData: keepPreviousData,
    })
    const onColumnFiltersChange: OnChangeFn<ColumnFiltersState> = updater => {
        setColumnFilters(updater)
        setPagination(current => ({ ...current, pageIndex: 0 }))
    }
    // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns functions the React compiler cannot memoize; the hook only hands the instance to the table components
    const table = useReactTable({
        columns,
        data: query.data?.items ?? [],
        getCoreRowModel: getCoreRowModel(),
        manualFiltering: true,
        manualPagination: true,
        onColumnFiltersChange,
        onPaginationChange: setPagination,
        rowCount: query.data?.itemCount ?? 0,
        state: { columnFilters, pagination },
    })
    return {
        error: query.error,
        isError: query.isError,
        isLoading: query.isLoading,
        onRetry: () => {
            void query.refetch()
        },
        table,
        total: query.data?.itemCount ?? 0,
    }
}
