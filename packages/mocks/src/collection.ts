import { http, type HttpHandler, HttpResponse } from 'msw'

import { type Guarded, notFound, paginate, type Path } from './helpers'

export interface Collection<T extends Row> {
    commit: (rows: T[]) => void
    guarded: Guarded
    matches: (row: T, query: URLSearchParams) => boolean
    path: Path
    route: string
    rows: () => T[]
}

interface Row {
    createDate: string
    id: string
}

export function collectionHandlers<T extends Row>(
    config: Collection<T>,
    operations: readonly ('create' | 'remove' | 'update')[] = []
): HttpHandler[] {
    const { commit, guarded, matches, path, route, rows } = config
    const done = () => {
        const answer = guarded(() => null)
        return answer.ok ? new HttpResponse(null, { status: 204 }) : answer
    }
    const handlers: HttpHandler[] = [
        http.get(path(route), ({ request }) =>
            guarded(() =>
                paginate(
                    rows().filter(row =>
                        matches(row, new URL(request.url).searchParams)
                    ),
                    request
                )
            )
        ),
        http.get(path(`${route}/:id`), ({ params }) => {
            const found = rows().find(row => row.id === params.id)
            return found ? guarded(() => found) : notFound()
        }),
    ]
    if (operations.includes('update'))
        handlers.push(
            http.put(path(`${route}/:id`), async ({ params, request }) => {
                const found = rows().find(row => row.id === params.id)
                if (!found) return notFound()
                Object.assign(found, await request.json())
                return done()
            })
        )
    if (operations.includes('remove'))
        handlers.push(
            http.delete(path(`${route}/:id`), ({ params }) => {
                commit(rows().filter(row => row.id !== params.id))
                return done()
            })
        )
    return handlers
}

export function contains(value: string, query: null | string): boolean {
    return value.toLowerCase().includes((query ?? '').toLowerCase())
}
