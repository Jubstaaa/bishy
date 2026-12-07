import { http, type HttpHandler, HttpResponse } from 'msw'

import type { Guarded, Path } from './helpers'

import { matchesBoolean, matchesNumber } from './collection'
import { paginate } from './helpers'
import {
    customerEventReports,
    customerReports,
    XLSX_TYPE,
} from './report-fixtures'

type Rows = (query: URLSearchParams) => unknown[]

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
        download(path, guarded, '/Employee/Reports/Dashboard', () => []),
        ...['/Employee/Sms', '/Employee/Notifications'].map(route =>
            download(path, guarded, route, () => [])
        ),
    ]
}

function download(
    path: Path,
    guarded: Guarded,
    route: string,
    rows: Rows
): HttpHandler {
    return http.get(path(`${route}/Download`), ({ request }) =>
        guarded(() => null).ok
            ? new HttpResponse(
                  new Blob([
                      String(rows(new URL(request.url).searchParams).length),
                  ]),
                  { headers: { 'Content-Type': XLSX_TYPE } }
              )
            : new HttpResponse(null, { status: 401 })
    )
}

function exported(
    path: Path,
    guarded: Guarded,
    route: string,
    rows: Rows
): HttpHandler[] {
    return [
        http.get(path(route), ({ request }) =>
            guarded(() =>
                paginate(
                    rows(new URL(request.url).searchParams) as never,
                    request
                )
            )
        ),
        download(path, guarded, route, rows),
    ]
}
