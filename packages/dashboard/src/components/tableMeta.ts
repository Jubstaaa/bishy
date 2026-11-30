import '@tanstack/react-table'

export type FilterMeta =
    | { kind: 'date'; label: string }
    | { kind: 'select'; label: string; options: FilterOption[] }
    | { kind: 'text'; label: string }

export interface FilterOption {
    label: string
    value: number | string
}

declare module '@tanstack/react-table' {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- generics must match the augmented interface
    interface ColumnMeta<TData, TValue> {
        filter?: FilterMeta
        filterOnly?: boolean
    }
}
