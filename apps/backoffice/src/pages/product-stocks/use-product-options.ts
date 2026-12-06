import { useSelect } from '@refinedev/core'

const PAGE = { pageSize: 100 }

export function useProductOptions() {
    return useSelect({
        optionLabel: 'name',
        optionValue: 'id',
        pagination: PAGE,
        resource: 'products',
    }).options
}
