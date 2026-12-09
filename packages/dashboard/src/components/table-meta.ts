import '@tanstack/react-table'

export type FilterMeta =
    | { kind: 'date'; label: string }
    | { kind: 'number'; label: string }
    | { kind: 'select'; label: string; options: FilterMetaOption[] }
    | { kind: 'text'; label: string }

export interface FilterMetaOption {
    label: string
    value: boolean | number | string
}

export interface FilterOption {
    label: string
    value: number | string
}

declare module '@tanstack/react-table' {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- generics must match the augmented interface
    interface ColumnMeta<TData, TValue> {
        filter?: FilterMeta
        filterOnly?: boolean
        wrap?: boolean
    }
}
