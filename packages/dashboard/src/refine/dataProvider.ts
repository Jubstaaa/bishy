import type {
    BaseKey,
    BaseRecord,
    CrudFilter,
    CrudSort,
    DataProvider,
    HttpError,
} from '@refinedev/core'

import { z } from 'zod'

import type {
    ListOperation,
    ResourceDefinition,
    ResourceMap,
} from './resources'

const DEFAULT_PAGE_SIZE = 20
const MAX_PAGE_SIZE = 100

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

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/u
const DATE_BOUND = /^(Start|End)\w*Date$/u
const START_OF_DAY = 'T00:00:00.000'
const END_OF_DAY = 'T23:59:59.999'

function isBlank(value: unknown): boolean {
    return value === undefined || value === null || value === ''
}

function listQuery(
    list: ListOperation,
    {
        filters = [],
        pagination,
        sorters = [],
    }: {
        filters?: CrudFilter[]
        pagination?: { currentPage?: number; pageSize?: number }
        sorters?: CrudSort[]
    }
): Record<string, boolean | number | string> {
    const query: Record<string, boolean | number | string> = {
        PageIndex: pagination?.currentPage ?? 1,
        PageSize: Math.min(
            pagination?.pageSize ?? DEFAULT_PAGE_SIZE,
            MAX_PAGE_SIZE
        ),
    }
    const [sorter] = sorters
    if (sorter) {
        query.SortBy = mapped(list.sorts, sorter.field, 'sort')
        query.IsDescending = sorter.order === 'desc'
    }
    for (const filter of filters) {
        if (!('field' in filter) || isBlank(filter.value)) continue
        const param = mapped(list.filters, filter.field, 'filter')
        query[param] = toQueryValue(
            param,
            filter.value as boolean | number | string
        )
    }
    return query
}

function mapped(
    map: Record<string, string> | undefined,
    field: string,
    kind: string
): string {
    const param = map?.[field]
    if (!param) throw new Error(`No ${kind} parameter mapped for "${field}"`)
    return param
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

function toQueryValue(
    param: string,
    value: boolean | number | string
): boolean | number | string {
    const bound = DATE_BOUND.exec(param)?.[1]
    if (!bound || typeof value !== 'string' || !DATE_ONLY.test(value))
        return value
    return new Date(
        `${value}${bound === 'Start' ? START_OF_DAY : END_OF_DAY}`
    ).toISOString()
}
