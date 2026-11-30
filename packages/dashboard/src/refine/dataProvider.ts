import type {
    BaseKey,
    BaseRecord,
    DataProvider,
    HttpError,
} from '@refinedev/core'

import { z } from 'zod'

import type {
    ListOperation,
    ResourceDefinition,
    ResourceLoader,
} from './resources'

import { listQuery } from './listQuery'

const statusSchema = z.object({ status: z.number() })

class ResourceError extends Error implements HttpError {
    readonly statusCode: number

    constructor(message: string, statusCode: number) {
        super(message)
        this.name = 'ResourceError'
        this.statusCode = statusCode
    }
}

export function createResourceDataProvider(
    loadResources: ResourceLoader,
    apiUrl: string
): DataProvider {
    return {
        create: ({ resource, variables }) =>
            run(async () => {
                const create = await operation(resource, 'create')
                const { data: id } = await create({
                    body: variables as never,
                    throwOnError: true,
                })
                return { data: { id, ...variables } as never }
            }),
        deleteOne: ({ id, resource }) =>
            run(async () => {
                const remove = await operation(resource, 'remove')
                await remove({ path: pathOf(id), throwOnError: true })
                return { data: { id } as never }
            }),
        getApiUrl: () => apiUrl,
        getList: ({ filters, pagination, resource, sorters }) =>
            run(async () => {
                const list = await listOperation(resource)
                const { data } = await list.call({
                    query: listQuery(list, {
                        filters,
                        pagination,
                        sorters,
                    }) as never,
                    throwOnError: true,
                })
                return { data: data.items as never[], total: data.itemCount }
            }),
        getOne: ({ id, resource }) =>
            run(async () => {
                const one = await operation(resource, 'one')
                const { data } = await one({
                    path: pathOf(id),
                    throwOnError: true,
                })
                return { data: data as never }
            }),
        update: ({ id, resource, variables }) =>
            run(async () => {
                const update = await operation(resource, 'update')
                await update({
                    body: variables as never,
                    path: pathOf(id),
                    throwOnError: true,
                })
                return { data: { id, ...variables } as never }
            }),
    }

    async function definition(resource: string): Promise<ResourceDefinition> {
        const found = (await loadResources())[resource]
        if (!found) throw new Error(`Unknown resource "${resource}"`)
        return found
    }

    async function operation<K extends 'create' | 'one' | 'remove' | 'update'>(
        resource: string,
        kind: K
    ): Promise<NonNullable<ResourceDefinition[K]>> {
        const found = (await definition(resource))[kind]
        if (!found)
            throw new Error(`Resource "${resource}" has no ${kind} operation`)
        return found
    }

    async function listOperation(resource: string): Promise<ListOperation> {
        const found = (await definition(resource)).list
        if (!found)
            throw new Error(`Resource "${resource}" has no list operation`)
        return found
    }
}

function pathOf(id: BaseKey): { id: string } {
    return { id: String(id) }
}

async function run<T extends { data: BaseRecord | BaseRecord[] }>(
    call: () => Promise<T>
): Promise<T> {
    try {
        return await call()
    } catch (error) {
        throw toHttpError(error)
    }
}

function toHttpError(error: unknown): ResourceError {
    const status = statusSchema.safeParse(error)
    return new ResourceError(
        error instanceof Error ? error.message : 'Request failed',
        status.success ? status.data.status : 500
    )
}
