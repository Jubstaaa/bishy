import type { HttpHandler } from 'msw'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

import { collectionHandlers, contains, matchesNumber } from './collection'

const ALL_OPERATIONS = ['create', 'remove', 'update'] as const

interface Localized {
    languageCode: string
}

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

function stampedRecord<T extends { localizations: Localized[] }>(
    body: T,
    id: string
) {
    const stamp = { createDate: new Date().toISOString(), status: 0 }
    return {
        ...body,
        ...stamp,
        id,
        localizations: body.localizations.map(item => ({
            ...item,
            ...stamp,
            id: crypto.randomUUID(),
        })),
    }
}

function withDefaultLanguage<T extends Localized>(localizations: T[]): T {
    const found =
        localizations.find(item => item.languageCode === 'tr') ??
        localizations.at(0)
    if (!found) throw new Error('A record without localizations')
    return found
}
