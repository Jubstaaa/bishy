import { http, type HttpHandler, HttpResponse } from 'msw'

import type { Guarded, Path } from './helpers'

import { contains, matchesBoolean, matchesNumber } from './collection'
import { paginate } from './helpers'
import {
    customerEventReports,
    customerReports,
    notificationLogs,
    smsLogs,
    XLSX_TYPE,
} from './reportFixtures'

type Rows = (query: URLSearchParams) => { createDate?: string }[]

export function reportHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    return [
        ...exported(path, guarded, '/Employee/Reports/Customer', query =>
            customerReports.filter(
                row =>
                    matchesBoolean(row.hasCard, query.get('HasCard')) &&
                    matchesBoolean(
                        row.hasSmsPermission,
                        query.get('HasSmsPermission')
                    ) &&
                    matchesNumber(row.status, query.get('Status'))
            )
        ),
        ...exported(path, guarded, '/Employee/Reports/CustomerEvents', query =>
            customerEventReports.filter(
                row =>
                    query.get('Type') === null ||
                    row.type === Number(query.get('Type'))
            )
        ),
        ...exported(path, guarded, '/Employee/Sms', query =>
            smsLogs.filter(
                row =>
                    contains(row.content, query.get('ContentQuery')) &&
                    contains(
                        `${row.name} ${row.surname}`,
                        query.get('FullNameQuery')
                    )
            )
        ),
        ...exported(path, guarded, '/Employee/Notifications', query =>
            notificationLogs.filter(
                row =>
                    contains(row.title, query.get('TitleQuery')) &&
                    contains(row.content, query.get('ContentQuery'))
            )
        ),
    ]
}

function exported(
    path: Path,
    guarded: Guarded,
    route: string,
    rows: Rows
): HttpHandler[] {
    const matching = (request: Request) =>
        rows(new URL(request.url).searchParams)
    return [
        http.get(path(route), ({ request }) =>
            guarded(() => paginate(matching(request) as never, request))
        ),
        http.get(path(`${route}/Download`), ({ request }) =>
            guarded(() => null).ok
                ? new HttpResponse(
                      new Blob([String(matching(request).length)]),
                      { headers: { 'Content-Type': XLSX_TYPE } }
                  )
                : new HttpResponse(null, { status: 401 })
        ),
    ]
}
