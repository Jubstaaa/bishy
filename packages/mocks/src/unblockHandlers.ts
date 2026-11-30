import { http, type HttpHandler, HttpResponse } from 'msw'

import type { Path } from './helpers'
import type { MockApiState } from './state'

export const LOCKED_PHONE = '+905550000423'
const LOCKED_STATUS = 423

export function unblockHandlers(
    path: Path,
    state: MockApiState
): HttpHandler[] {
    return [
        http.post(path('/Auth/Login'), async ({ request }) => {
            const { username } = (await request.clone().json()) as {
                username: string
            }
            return username === LOCKED_PHONE && !state.lineUnblocked
                ? HttpResponse.json(
                      { error: 'Hattın bloke edilmiş.' },
                      { status: LOCKED_STATUS }
                  )
                : undefined
        }),
        http.put(path('/Auth/UnblockLine'), ({ request }) => {
            state.lineUnblocked =
                new URL(request.url).searchParams.get('phone') === LOCKED_PHONE
            return HttpResponse.json({})
        }),
    ]
}
