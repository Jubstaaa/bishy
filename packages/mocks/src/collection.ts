import { http, type HttpHandler, HttpResponse } from 'msw'

import { type Guarded, notFound, paginate, type Path } from './helpers'

export interface Collection<T extends Row> {
    build?: (body: never, id: string) => T
    commit: (rows: T[]) => void
    guarded: Guarded
    matches: (row: T, query: URLSearchParams) => boolean
    path: Path
    route: string
    rows: () => T[]
    toListItem?: (row: T) => Row
}

export interface Localized {
    languageCode: string
}

interface LocalizedBody {
    localizations?: (Record<string, unknown> & { id?: null | string })[]
}

interface Row {
    createDate: string
    id: string
}

export function collectionHandlers<T extends Row>(
    config: Collection<T>,
    operations: readonly ('create' | 'remove' | 'update')[] = []
): HttpHandler[] {
    const { build, commit, guarded, matches, path, route, rows } = config
    const toListItem = config.toListItem ?? ((row: T): Row => row)
    const done = () => {
        const answer = guarded(() => null)
        return answer.ok ? new HttpResponse(null, { status: 204 }) : answer
    }
    const handlers: HttpHandler[] = [
        http.get(path(route), ({ request }) =>
            guarded(() =>
                paginate(
                    rows()
                        .filter(row =>
                            matches(row, new URL(request.url).searchParams)
                        )
                        .map(toListItem),
                    request
                )
            )
        ),
        http.get(path(`${route}/:id`), ({ params }) => {
            const found = rows().find(row => row.id === params.id)
            return found ? guarded(() => found) : notFound()
        }),
    ]
    if (build && operations.includes('create'))
        handlers.push(
            http.post(path(route), async ({ request }) => {
                const id = crypto.randomUUID()
                commit([build((await request.json()) as never, id), ...rows()])
                return guarded(() => id)
            })
        )
    if (operations.includes('update'))
        handlers.push(
            http.put(path(`${route}/:id`), async ({ params, request }) => {
                const found = rows().find(row => row.id === params.id)
                if (!found) return notFound()
                Object.assign(
                    found,
                    updated(found, (await request.json()) as LocalizedBody)
                )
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

export function contains(
    value: null | string | undefined,
    query: null | string
): boolean {
    return (value ?? '').toLowerCase().includes((query ?? '').toLowerCase())
}

export function matchesBoolean(value: boolean, query: null | string): boolean {
    return query === null || value === (query === 'true')
}

export function matchesNumber(value: number, query: null | string): boolean {
    return query === null || value === Number(query)
}

export function stampedRecord<T extends { localizations: Localized[] }>(
    body: T,
    id: string
): Row & T {
    const stamp = { createDate: new Date().toISOString(), status: 0 }
    return {
        ...body,
        ...stamp,
        id,
        localizations: body.localizations.map(item => ({
            ...item,
            ...stamp,
            id: crypto.randomUUID(),
        })),
    }
}

export function withDefaultLanguage<T extends Localized>(
    localizations: T[]
): T {
    const found =
        localizations.find(item => item.languageCode === 'tr') ??
        localizations.at(0)
    if (!found) throw new Error('A record without localizations')
    return found
}

function updated(row: Row, body: LocalizedBody) {
    if (!body.localizations) return body
    const existing = (row as LocalizedBody & Row).localizations ?? []
    return {
        ...body,
        localizations: body.localizations.map(item => ({
            createDate: new Date().toISOString(),
            ...existing.find(old => old.id === item.id),
            ...item,
            id: item.id ?? crypto.randomUUID(),
        })),
    }
}
