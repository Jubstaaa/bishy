import { http, type HttpHandler, HttpResponse } from 'msw'

import type { Guarded, Path } from './helpers'

import { matchesBoolean, matchesNumber } from './collection'
import { paginate } from './helpers'
import { customerReports, XLSX_TYPE } from './reportFixtures'

export function reportHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    const matching = (request: Request) => {
        const query = new URL(request.url).searchParams
        return customerReports.filter(
            row =>
                matchesBoolean(row.hasCard, query.get('HasCard')) &&
                matchesBoolean(
                    row.hasSmsPermission,
                    query.get('HasSmsPermission')
                ) &&
                matchesNumber(row.status, query.get('Status'))
        )
    }
    return [
        http.get(path('/Employee/Reports/Customer'), ({ request }) =>
            guarded(() => paginate(matching(request), request))
        ),
        http.get(path('/Employee/Reports/Customer/Download'), ({ request }) =>
            guarded(() => null).ok
                ? new HttpResponse(
                      new Blob([String(matching(request).length)]),
                      {
                          headers: {
                              'Content-Disposition':
                                  'attachment; filename="CustomerReport.xlsx"',
                              'Content-Type': XLSX_TYPE,
                          },
                      }
                  )
                : new HttpResponse(null, { status: 401 })
        ),
    ]
}
