import type {
    BaseKey,
    BaseRecord,
    DataProvider,
    HttpError,
} from '@refinedev/core'

import type {
    ListOperation,
    ResourceDefinition,
    ResourceMap,
} from './resources'

import { classifyError } from '../errors/classifyError'
import { listQuery } from './listQuery'

class ResourceError extends Error implements HttpError {
    readonly errors: Record<string, string>
    readonly statusCode: number

    constructor(
        message: string,
        statusCode: number,
        errors: Record<string, string>
    ) {
        super(message)
        this.name = 'ResourceError'
        this.errors = errors
        this.statusCode = statusCode
    }
}

export function createResourceDataProvider(
    resources: ResourceMap,
    apiUrl: string
): DataProvider {
    return {
        create: ({ resource, variables }) =>
            run(async () => {
                const { data: id } = await operation(
                    resource,
                    'create'
                )({ body: variables as never, throwOnError: true })
                return { data: { id, ...variables } as never }
            }),
        deleteOne: ({ id, resource }) =>
            run(async () => {
                await operation(
                    resource,
                    'remove'
                )({ path: pathOf(id), throwOnError: true })
                return { data: { id } as never }
            }),
        getApiUrl: () => apiUrl,
        getList: ({ filters, pagination, resource, sorters }) =>
            run(async () => {
                const list = listOperation(resource)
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
                const { data } = await operation(
                    resource,
                    'one'
                )({ path: pathOf(id), throwOnError: true })
                return { data: data as never }
            }),
        update: ({ id, resource, variables }) =>
            run(async () => {
                await operation(
                    resource,
                    'update'
                )({
                    body: variables as never,
                    path: pathOf(id),
                    throwOnError: true,
                })
                return { data: { id, ...variables } as never }
            }),
    }

    function definition(resource: string): ResourceDefinition {
        const found = resources[resource]
        if (!found) throw new Error(`Unknown resource "${resource}"`)
        return found
    }

    function operation<K extends 'create' | 'one' | 'remove' | 'update'>(
        resource: string,
        kind: K
    ): NonNullable<ResourceDefinition[K]> {
        const found = definition(resource)[kind]
        if (!found)
            throw new Error(`Resource "${resource}" has no ${kind} operation`)
        return found
    }

    function listOperation(resource: string): ListOperation {
        const found = definition(resource).list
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

function toHttpError(error: unknown): unknown {
    const { fieldErrors, kind, message, status } = classifyError(error)
    return kind === 'unknown'
        ? error
        : new ResourceError(message, status, fieldErrors)
}
