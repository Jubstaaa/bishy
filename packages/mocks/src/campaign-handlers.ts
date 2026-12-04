import { http, type HttpHandler, HttpResponse } from 'msw'

import type { Guarded, Path } from './helpers'

import { campaigns } from './campaign-fixtures'
import { contains, matchesNumber } from './collection'
import { notFound, paginate } from './helpers'
import { XLSX_TYPE } from './report-fixtures'

const ROUTE = '/Employee/CommunicationCampaigns'

export function campaignHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    const matching = (request: Request) => {
        const query = new URL(request.url).searchParams
        return campaigns.filter(
            campaign =>
                contains(campaign.title, query.get('TitleQuery')) &&
                matchesNumber(campaign.channel, query.get('Channel'))
        )
    }
    return [
        http.get(path(ROUTE), ({ request }) =>
            guarded(() => paginate(matching(request), request))
        ),
        http.get(path(`${ROUTE}/Download`), ({ request }) =>
            guarded(() => null).ok
                ? new HttpResponse(
                      new Blob([String(matching(request).length)]),
                      {
                          headers: { 'Content-Type': XLSX_TYPE },
                      }
                  )
                : new HttpResponse(null, { status: 401 })
        ),
        http.get(path(`${ROUTE}/:id`), ({ params }) => {
            const found = campaigns.find(campaign => campaign.id === params.id)
            return found ? guarded(() => found) : notFound()
        }),
        http.post(path(ROUTE), () =>
            guarded(() => campaigns[0]?.id ?? crypto.randomUUID())
        ),
    ]
}
