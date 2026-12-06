import { FeedbackStatus } from '@bishy/api'
import { http, type HttpHandler, HttpResponse } from 'msw'

import type { MockApiState } from './state'

import {
    badRequest,
    type Guarded,
    notFound,
    pageOf,
    type Path,
} from './helpers'
import {
    ACTIVE_CALL_REQUEST_ERROR,
    customerFeedbackTemplates,
} from './support-customer-fixtures'

export function supportCustomerHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    return [
        http.get(path('/Customer/Feedbacks/Active/Count'), () =>
            guarded(
                () =>
                    state.customerFeedbacks.filter(
                        row => row.feedbackStatus === FeedbackStatus.IN_PROGRESS
                    ).length
            )
        ),
        http.get(path('/Customer/Feedbacks/:id'), ({ params }) => {
            const found = state.customerFeedbacks.find(
                row => row.id === params.id
            )
            return found ? guarded(() => found) : notFound()
        }),
        http.get(path('/Customer/Feedbacks'), ({ request }) =>
            guarded(() => pageOf(state.customerFeedbacks, request))
        ),
        http.post(path('/Customer/Feedbacks'), async ({ request }) => {
            const { feedbackTemplateId } = (await request.json()) as {
                feedbackTemplateId: string
            }
            const template = customerFeedbackTemplates.find(
                row => row.id === feedbackTemplateId
            )
            if (!template) return notFound()
            state.customerFeedbacks = [
                {
                    createDate: '2026-11-30T09:00:00Z',
                    date: '2026-11-30T09:00:00Z',
                    feedbackStatus: 0,
                    id: `f2000000-0000-4000-8000-${String(state.customerFeedbacks.length + 1).padStart(12, '0')}`,
                    message: template.message,
                    status: 0,
                    title: template.title,
                },
                ...state.customerFeedbacks,
            ]
            return new HttpResponse(null, { status: 200 })
        }),
        http.get(path('/Customer/FeedbackTemplates'), () =>
            guarded(() => customerFeedbackTemplates)
        ),
        http.post(path('/Customer/CallRequests'), () => {
            if (state.callRequested)
                return badRequest(ACTIVE_CALL_REQUEST_ERROR)
            state.callRequested = true
            return new HttpResponse(null, { status: 200 })
        }),
    ]
}
