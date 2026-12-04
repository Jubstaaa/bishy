import { ApiError } from '@bishy/auth'
import { describe, expect, it, vi } from 'vitest'

import { createAccessControlProvider } from './access-control'
import { createResourceDataProvider } from './data-provider'
import { defineResources } from './resources'

const items = [{ id: 'a' }, { id: 'b' }]

function setup() {
    const list = vi.fn(() =>
        Promise.resolve({ data: { itemCount: 42, items } })
    )
    const one = vi.fn(() => Promise.resolve({ data: { id: 'a', name: 'Ada' } }))
    const create = vi.fn(() => Promise.resolve({ data: 'new-id' }))
    const update = vi.fn(() => Promise.resolve({ data: {} }))
    const remove = vi.fn(() => Promise.resolve({ data: {} }))
    const resources = defineResources({
        people: {
            create,
            list: {
                call: list,
                filters: {
                    from: 'StartCreateDate',
                    name: 'NameQuery',
                    status: 'Status',
                    to: 'EndCreateDate',
                },
                sorts: { createDate: 'CreateDate' },
            },
            one,
            permissions: { list: 'DisplayPerson', show: 'DisplayPersonDetail' },
            remove,
            update,
        },
    })
    return {
        create,
        list,
        one,
        provider: createResourceDataProvider(
            () => Promise.resolve(resources),
            'https://api.test'
        ),
        remove,
        resources,
        update,
    }
}

describe('resource data provider', () => {
    it('maps the list request to the paging, sort and filter parameters', async () => {
        const { list, provider } = setup()

        const result = await provider.getList({
            filters: [
                { field: 'name', operator: 'eq', value: 'ada' },
                { field: 'status', operator: 'eq', value: 0 },
                { field: 'name', operator: 'eq', value: '' },
            ],
            pagination: { currentPage: 3, pageSize: 50 },
            resource: 'people',
            sorters: [{ field: 'createDate', order: 'desc' }],
        })

        expect(list).toHaveBeenCalledWith({
            query: {
                IsDescending: true,
                NameQuery: 'ada',
                PageIndex: 3,
                PageSize: 50,
                SortBy: 'CreateDate',
                Status: 0,
            },
            throwOnError: true,
        })
        expect(result).toEqual({ data: items, total: 42 })
    })

    it('turns the day of a date range filter into the start or the end of that day', async () => {
        const { list, provider } = setup()
        const dayStart = new Date('2026-06-01T00:00:00.000').toISOString()
        const dayEnd = new Date('2026-06-30T23:59:59.999').toISOString()

        await provider.getList({
            filters: [
                { field: 'from', operator: 'eq', value: '2026-06-01' },
                { field: 'to', operator: 'eq', value: '2026-06-30' },
            ],
            resource: 'people',
        })

        expect(list).toHaveBeenCalledWith({
            query: expect.objectContaining({
                EndCreateDate: dayEnd,
                StartCreateDate: dayStart,
            }) as unknown,
            throwOnError: true,
        })
    })

    it('starts at the first page with the default size and caps the size at 100', async () => {
        const { list, provider } = setup()

        await provider.getList({ resource: 'people' })
        await provider.getList({
            pagination: { currentPage: 1, pageSize: 500 },
            resource: 'people',
        })

        expect(list).toHaveBeenNthCalledWith(1, {
            query: { PageIndex: 1, PageSize: 20 },
            throwOnError: true,
        })
        expect(list).toHaveBeenNthCalledWith(2, {
            query: { PageIndex: 1, PageSize: 100 },
            throwOnError: true,
        })
    })

    it('fails loudly on a filter or sort field that is not mapped', async () => {
        const { provider } = setup()

        await expect(
            provider.getList({
                filters: [{ field: 'nope', operator: 'eq', value: 'x' }],
                resource: 'people',
            })
        ).rejects.toThrow('No filter parameter mapped for "nope"')
        await expect(
            provider.getList({
                resource: 'people',
                sorters: [{ field: 'nope', order: 'asc' }],
            })
        ).rejects.toThrow('No sort parameter mapped for "nope"')
    })

    it('reads, creates, updates and deletes through the mapped operations', async () => {
        const { create, one, provider, remove, update } = setup()

        expect(await provider.getOne({ id: 'a', resource: 'people' })).toEqual({
            data: { id: 'a', name: 'Ada' },
        })
        expect(one).toHaveBeenCalledWith({
            path: { id: 'a' },
            throwOnError: true,
        })

        expect(
            await provider.create({
                resource: 'people',
                variables: { name: 'Bob' },
            })
        ).toEqual({ data: { id: 'new-id', name: 'Bob' } })
        expect(create).toHaveBeenCalledWith({
            body: { name: 'Bob' },
            throwOnError: true,
        })

        await provider.update({
            id: 'a',
            resource: 'people',
            variables: { name: 'Cy' },
        })
        expect(update).toHaveBeenCalledWith({
            body: { name: 'Cy' },
            path: { id: 'a' },
            throwOnError: true,
        })

        expect(
            await provider.deleteOne({ id: 'a', resource: 'people' })
        ).toEqual({ data: { id: 'a' } })
        expect(remove).toHaveBeenCalledWith({
            path: { id: 'a' },
            throwOnError: true,
        })
    })

    it('turns a failed call into an error with the HTTP status', async () => {
        const { list, provider } = setup()
        list.mockRejectedValueOnce(
            new ApiError(404, 'not found', { body: { error: 'x' } })
        )

        await expect(
            provider.getList({ resource: 'people' })
        ).rejects.toMatchObject({
            message: 'Aradığın kayıt bulunamadı.',
            statusCode: 404,
        })
    })

    it('hands field errors to Refine so the form fields show them', async () => {
        const { list, provider } = setup()
        list.mockRejectedValueOnce(
            new ApiError(400, 'x', {
                body: { errors: { PhoneNumber: ['Telefon geçersiz.'] } },
            })
        )

        await expect(
            provider.getList({ resource: 'people' })
        ).rejects.toMatchObject({
            errors: { phoneNumber: 'Telefon geçersiz.' },
            statusCode: 400,
        })
    })

    it('rejects an unknown resource and an operation the resource does not have', async () => {
        const { provider } = setup()
        const bare = createResourceDataProvider(
            () => Promise.resolve(defineResources({ empty: {} })),
            'https://api.test'
        )

        await expect(
            provider.getOne({ id: '1', resource: 'ghosts' })
        ).rejects.toThrow('Unknown resource "ghosts"')
        await expect(
            bare.getOne({ id: '1', resource: 'empty' })
        ).rejects.toThrow('Resource "empty" has no one operation')
    })
})

describe('access control provider', () => {
    it('allows an action only with the permission the resource names for it', async () => {
        const { resources } = setup()
        const provider = createAccessControlProvider(
            () => Promise.resolve(resources),
            () => Promise.resolve(['DisplayPerson'])
        )

        expect(
            await provider.can({ action: 'list', resource: 'people' })
        ).toEqual({
            can: true,
        })
        expect(
            await provider.can({ action: 'show', resource: 'people' })
        ).toEqual({
            can: false,
        })
        expect(
            await provider.can({ action: 'create', resource: 'people' })
        ).toEqual({
            can: false,
        })
        expect(
            await provider.can({ action: 'list', resource: 'ghosts' })
        ).toEqual({
            can: false,
        })
        expect(await provider.can({ action: 'list' })).toEqual({ can: true })
    })
})
