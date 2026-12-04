import type { HttpHandler } from 'msw'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

import {
    collectionHandlers,
    contains,
    matchesNumber,
    stampedRecord,
    withDefaultLanguage,
} from './collection'

const ALL_OPERATIONS = ['create', 'remove', 'update'] as const

export function contentHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const common = { guarded, path }
    return [
        ...collectionHandlers(
            {
                ...common,
                build: (body, id) => stampedRecord(body, id),
                commit: rows => (state.faqs = rows),
                matches: (row, query) =>
                    contains(
                        withDefaultLanguage(row.localizations).question,
                        query.get('QuestionQuery')
                    ) &&
                    matchesNumber(row.platformType, query.get('PlatformType')),
                route: '/Employee/Faqs',
                rows: () => state.faqs,
                toListItem: row => ({
                    ...row,
                    ...withDefaultLanguage(row.localizations),
                    id: row.id,
                }),
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body, id) => stampedRecord(body, id),
                commit: rows => (state.smsTemplates = rows),
                matches: (row, query) =>
                    contains(
                        withDefaultLanguage(row.localizations).content,
                        query.get('SearchQuery')
                    ) && matchesNumber(row.userType, query.get('UserType')),
                route: '/Employee/SmsTemplates',
                rows: () => state.smsTemplates,
                toListItem: row => ({
                    ...row,
                    content: withDefaultLanguage(row.localizations).content,
                }),
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body, id) => stampedRecord(body, id),
                commit: rows => (state.feedbackTemplates = rows),
                matches: (row, query) => {
                    const own = withDefaultLanguage(row.localizations)
                    return (
                        contains(own.title, query.get('TitleQuery')) &&
                        contains(own.message, query.get('MessageQuery')) &&
                        matchesNumber(row.type, query.get('Type'))
                    )
                },
                route: '/Employee/FeedbackTemplates',
                rows: () => state.feedbackTemplates,
                toListItem: row => ({
                    ...row,
                    ...withDefaultLanguage(row.localizations),
                    id: row.id,
                }),
            },
            ALL_OPERATIONS
        ),
    ]
}
