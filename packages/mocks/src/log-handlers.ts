import { http, type HttpHandler } from 'msw'

import type { Guarded, Path } from './helpers'

import { contains, matchesNumber } from './collection'
import { notFound, pageOf, paginate } from './helpers'
import { logRows, notificationRequestRows } from './log-fixtures'

export function logHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    return [
        http.get(path('/Employee/Logs'), ({ request }) => {
            const query = new URL(request.url).searchParams
            return guarded(() =>
                pageOf(
                    logRows.filter(
                        row =>
                            contains(row.path, query.get('PathQuery')) &&
                            contains(row.method, query.get('MethodQuery')) &&
                            matchesNumber(
                                row.statusCode,
                                query.get('StatusCodeQuery')
                            ) &&
                            matchesNumber(row.logType, query.get('LogType'))
                    ),
                    request
                )
            )
        }),
        http.get(path('/Employee/Logs/:id'), ({ params }) => {
            const found = logRows.find(row => row.id === params.id)
            return found ? guarded(() => found) : notFound()
        }),
        http.get(path('/Employee/Notifications/Requests'), ({ request }) => {
            const query = new URL(request.url).searchParams
            return guarded(() =>
                paginate(
                    notificationRequestRows.filter(
                        row =>
                            contains(
                                `${row.name} ${row.surname}`,
                                query.get('FullNameQuery')
                            ) && matchesNumber(row.status, query.get('Status'))
                    ),
                    request
                )
            )
        }),
    ]
}
