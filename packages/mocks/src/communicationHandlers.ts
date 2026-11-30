import { http, type HttpHandler } from 'msw'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

export function communicationHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    return [
        http.get(path('/Common/CommunicationSettings'), () =>
            guarded(() => state.communication)
        ),
        http.put(path('/Common/CommunicationSettings'), async ({ request }) => {
            state.communication = (await request.json()) as {
                email: boolean
                sms: boolean
            }
            return guarded(() => ({}))
        }),
    ]
}
