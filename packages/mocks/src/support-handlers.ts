import { CallRequestStatus, FeedbackStatus } from '@bishy/api'
import { http, type HttpHandler } from 'msw'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

import { collectionHandlers, contains, matchesNumber } from './collection'

export function supportHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const common = { guarded, path }
    return [
        http.get(path('/Employee/Feedbacks/Unresolved/Count'), () =>
            guarded(
                () =>
                    state.feedbacks.filter(
                        row => row.feedbackStatus === FeedbackStatus.IN_PROGRESS
                    ).length
            )
        ),
        http.get(path('/Employee/CallRequests/New/Count'), () =>
            guarded(
                () =>
                    state.callRequests.filter(
                        row =>
                            row.callRequestStatus === CallRequestStatus.PENDING
                    ).length
            )
        ),
        ...collectionHandlers(
            {
                ...common,
                commit: rows => (state.feedbacks = rows),
                matches: (row, query) =>
                    contains(
                        `${row.customerName} ${row.customerSurname}`,
                        query.get('FullNameQuery')
                    ) &&
                    contains(
                        row.customerAccountCode,
                        query.get('AccountCodeQuery')
                    ) &&
                    matchesNumber(
                        row.feedbackStatus,
                        query.get('FeedbackStatus')
                    ),
                route: '/Employee/Feedbacks',
                rows: () => state.feedbacks,
            },
            ['remove', 'update']
        ),
        ...collectionHandlers(
            {
                ...common,
                commit: rows => (state.callRequests = rows),
                matches: (row, query) =>
                    contains(
                        `${row.name} ${row.surname}`,
                        query.get('FullNameQuery')
                    ) &&
                    contains(row.phone, query.get('PhoneQuery')) &&
                    matchesNumber(
                        row.callRequestStatus,
                        query.get('CallRequestStatus')
                    ),
                route: '/Employee/CallRequests',
                rows: () => state.callRequests,
            },
            ['update']
        ),
        ...collectionHandlers({
            ...common,
            commit: rows => (state.vposApplies = rows),
            matches: (row, query) =>
                contains(row.companyName, query.get('CompanyNameQuery')) &&
                contains(row.fullName, query.get('FullNameQuery')),
            route: '/Employee/VposApplies',
            rows: () => state.vposApplies,
        }),
        ...collectionHandlers({
            ...common,
            commit: rows => (state.contacts = rows),
            matches: (row, query) =>
                contains(row.fullName, query.get('FullNameQuery')) &&
                contains(row.email, query.get('EmailQuery')) &&
                contains(row.subject, query.get('SubjectQuery')),
            route: '/Employee/Contacts',
            rows: () => state.contacts,
        }),
    ]
}
