import type { EmployeeGetNotificationTemplateByIdViewModel } from '@bishy/api'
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
import { sampleConfig } from './template-fixtures'

const ALL_OPERATIONS = ['create', 'remove', 'update'] as const

export function templateHandlers(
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
                commit: rows => (state.templateParameters = rows),
                matches: (row, query) =>
                    contains(row.tag, query.get('TagQuery')) &&
                    contains(
                        withDefaultLanguage(row.localizations).name,
                        query.get('NameQuery')
                    ),
                route: '/Employee/TemplateParameters',
                rows: () => state.templateParameters,
                toListItem: row => ({
                    ...row,
                    isAutomated: row.databaseField !== null,
                    name: withDefaultLanguage(row.localizations).name,
                }),
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body, id) => stampedRecord(body, id),
                commit: rows => (state.notificationTemplateConfigs = rows),
                matches: () => true,
                route: '/Employee/NotificationTemplateConfigs',
                rows: () => state.notificationTemplateConfigs,
                toListItem: row => ({
                    ...row,
                    title: withDefaultLanguage(row.localizations).title,
                }),
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (
                    body: EmployeeGetNotificationTemplateByIdViewModel,
                    id
                ) => ({
                    ...stampedRecord(body, id),
                    notificationTemplateConfig: sampleConfig,
                }),
                commit: rows => (state.notificationTemplates = rows),
                matches: (row, query) =>
                    contains(
                        withDefaultLanguage(row.localizations).title,
                        query.get('TitleQuery')
                    ) && matchesNumber(row.type, query.get('Type')),
                route: '/Employee/NotificationTemplates',
                rows: () => state.notificationTemplates,
                toListItem: row => ({
                    ...row,
                    ...withDefaultLanguage(row.localizations),
                    id: row.id,
                    imageUrl: {},
                    notificationTemplateConfigId:
                        row.notificationTemplateConfig.id,
                }),
            },
            ALL_OPERATIONS
        ),
    ]
}
