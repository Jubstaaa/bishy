import { http, type HttpHandler, HttpResponse } from 'msw'

import type { MockApiState } from './state'

import { brandProfile } from './brand-fixtures'
import {
    type Guarded,
    isWrongSecret,
    notFound,
    paginate,
    type Path,
} from './helpers'

export function brandHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const done = () => guarded(() => ({}))
    return [
        http.get(path('/Brand/Users/Profile'), () =>
            guarded(() => brandProfile)
        ),
        http.get(path('/Common/Notifications'), ({ request }) =>
            guarded(() => paginate(matching(state, request), request))
        ),
        http.get(path('/Common/Notifications/UnreadCount'), () =>
            guarded(() => state.notifications.filter(n => !n.isRead).length)
        ),
        http.put(
            path('/Common/Notifications/UpdateAsRead'),
            async ({ request }) => {
                const ids = (await request.json()) as string[]
                for (const item of state.notifications)
                    if (ids.includes(item.id)) item.isRead = true
                return done()
            }
        ),
        http.delete(path('/Common/Notifications/:id'), ({ params }) => {
            const found = state.notifications.some(
                item => item.id === params.id
            )
            if (!found) return notFound()
            state.notifications = state.notifications.filter(
                item => item.id !== params.id
            )
            return done()
        }),
        http.delete(path('/Common/Notifications'), () => {
            state.notifications = []
            return done()
        }),
        http.get(path('/Common/CommunicationSettings'), () =>
            guarded(() => ({ email: true, sms: false }))
        ),
        http.put(path('/Common/Users/Profile'), () => done()),
        http.put(path('/Common/Users/Password'), async ({ request }) => {
            const body = (await request.json()) as { currentPassword: string }
            return isWrongSecret(body.currentPassword)
                ? HttpResponse.json(
                      { error: 'Mevcut şifre hatalı.' },
                      { status: 400 }
                  )
                : done()
        }),
    ]
}

function matching(state: MockApiState, request: Request) {
    const query = new URL(request.url).searchParams
    const title = (query.get('TitleQuery') ?? '').toLowerCase()
    const content = (query.get('ContentQuery') ?? '').toLowerCase()
    const status = query.get('Status')
    return state.notifications.filter(
        item =>
            item.title.toLowerCase().includes(title) &&
            item.content.toLowerCase().includes(content) &&
            (status === null || item.status === Number(status))
    )
}
