import { HttpResponse, type JsonBodyType } from 'msw'

import { WRONG_PASSWORD, WRONG_PIN } from './fixtures'

const DEFAULT_PAGE_SIZE = 20

export type Guarded = (body: () => JsonBodyType) => Response

export interface Page<T> {
    hasNextPage: boolean
    itemCount: number
    items: T[]
    maxPageCount: number
    pageIndex: number
}

export type Path = (suffix: string) => string

interface Row {
    createDate: string
}

export function badRequest(error: string): Response {
    return HttpResponse.json({ error }, { status: 400 })
}

export function isWrongSecret(secret: string): boolean {
    return secret === WRONG_PASSWORD || secret === WRONG_PIN
}

export function notFound(): Response {
    return HttpResponse.json({ error: 'Kayıt bulunamadı.' }, { status: 404 })
}

export function pageOf<T>(items: T[], request: Request): Page<T> {
    const query = new URL(request.url).searchParams
    const pageIndex = Number(
        query.get('PageIndex') ?? query.get('pageIndex') ?? 1
    )
    const pageSize = Number(
        query.get('PageSize') ?? query.get('pageSize') ?? DEFAULT_PAGE_SIZE
    )
    const start = (pageIndex - 1) * pageSize
    return {
        hasNextPage: start + pageSize < items.length,
        itemCount: items.length,
        items: items.slice(start, start + pageSize),
        maxPageCount: Math.ceil(items.length / pageSize),
        pageIndex,
    }
}

export function paginate<T extends Row>(items: T[], request: Request): Page<T> {
    const query = new URL(request.url).searchParams
    const direction = query.get('IsDescending') === 'true' ? -1 : 1
    const sorted =
        query.get('SortBy')?.toLowerCase() === 'createdate'
            ? [...items].sort(
                  (a, b) => direction * a.createDate.localeCompare(b.createDate)
              )
            : items
    return pageOf(sorted, request)
}
