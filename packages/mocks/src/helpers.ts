import { HttpResponse, type JsonBodyType } from 'msw'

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

export function notFound(): Response {
    return HttpResponse.json({ error: 'Kayıt bulunamadı.' }, { status: 404 })
}

export function paginate<T extends Row>(items: T[], request: Request): Page<T> {
    const query = new URL(request.url).searchParams
    const pageIndex = Number(query.get('PageIndex') ?? 1)
    const pageSize = Number(query.get('PageSize') ?? DEFAULT_PAGE_SIZE)
    const direction = query.get('IsDescending') === 'true' ? -1 : 1
    const sorted =
        query.get('SortBy')?.toLowerCase() === 'createdate'
            ? [...items].sort(
                  (a, b) => direction * a.createDate.localeCompare(b.createDate)
              )
            : items
    const start = (pageIndex - 1) * pageSize
    return {
        hasNextPage: start + pageSize < sorted.length,
        itemCount: sorted.length,
        items: sorted.slice(start, start + pageSize),
        maxPageCount: Math.ceil(sorted.length / pageSize),
        pageIndex,
    }
}
