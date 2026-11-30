import type { BaseRecord } from '@refinedev/core'

export type Action = 'create' | 'delete' | 'edit' | 'list' | 'show'

export interface DownloadOperation {
    call: DownloadCall
    fileName: string
}

export interface ListOperation {
    call: SdkCall<{ query: never }, ListPage>
    download?: DownloadOperation
    filters?: Record<string, string>
    sorts?: Record<string, string>
}

export interface ListPage {
    itemCount: number
    items: BaseRecord[]
}

export interface ResourceDefinition {
    create?: SdkCall<{ body: never }, unknown>
    list?: ListOperation
    one?: SdkCall<{ path: { id: string } }, BaseRecord>
    permissions?: Partial<Record<Action, string | true>>
    remove?: SdkCall<{ path: { id: string } }, unknown>
    update?: SdkCall<{ body: never; path: { id: string } }, unknown>
}

export type ResourceLoader = () => Promise<ResourceMap>

export type ResourceMap = Record<string, ResourceDefinition>

type DownloadCall = (options: {
    parseAs: 'blob'
    query: never
    throwOnError: true
}) => PromiseLike<{ data: unknown }>

type SdkCall<TOptions, TData> = (
    options: TOptions & { throwOnError: true }
) => PromiseLike<{ data: TData }>

export function defineResources<T extends ResourceMap>(resources: T): T {
    return resources
}
