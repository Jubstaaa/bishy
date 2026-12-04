import { describe, expect, it } from 'vitest'

import { filterQuery, listQuery } from './list-query'

const list = {
    call: () => Promise.reject(new Error('unused')),
    filters: {
        balanceMin: 'MinAccountBalance',
        createFrom: 'StartCreateDate',
        transactionTo: 'TransactionEndDate',
    },
    sorts: { createDate: 'CreateDate' },
}

describe('filterQuery', () => {
    it('maps filters, widens date bounds to whole days and passes numbers through', () => {
        const query = filterQuery(list, {
            filters: [
                { field: 'createFrom', operator: 'eq', value: '2026-06-01' },
                {
                    field: 'transactionTo',
                    operator: 'eq',
                    value: '2026-06-30',
                },
                { field: 'balanceMin', operator: 'eq', value: 10 },
            ],
        })

        expect(query).toEqual({
            MinAccountBalance: 10,
            StartCreateDate: new Date('2026-06-01T00:00:00.000').toISOString(),
            TransactionEndDate: new Date(
                '2026-06-30T23:59:59.999'
            ).toISOString(),
        })
    })

    it('leaves paging out, so downloads carry the filters only', () => {
        expect(
            filterQuery(list, {
                sorters: [{ field: 'createDate', order: 'desc' }],
            })
        ).toEqual({ IsDescending: true, SortBy: 'CreateDate' })
        expect(listQuery(list, {})).toEqual({ PageIndex: 1, PageSize: 20 })
    })
})
