import type { HttpHandler } from 'msw'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

import { sampleOrganization } from './catalog-fixtures'
import {
    collectionHandlers,
    contains,
    stampedRecord,
    withDefaultLanguage,
} from './collection'

const ALL_OPERATIONS = ['create', 'remove', 'update'] as const

export function catalogHandlers(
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
                commit: rows => (state.organizationCategories = rows),
                matches: (row, query) =>
                    contains(
                        withDefaultLanguage(row.localizations).title,
                        query.get('TitleQuery')
                    ),
                route: '/Employee/OrganizationCategories',
                rows: () => state.organizationCategories,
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
                build: (body: { name: string }, id) => ({
                    ...sampleOrganization,
                    ...body,
                    createDate: new Date().toISOString(),
                    id,
                }),
                commit: rows => (state.organizations = rows),
                matches: (row, query) =>
                    contains(row.name, query.get('NameQuery')),
                route: '/Employee/Organizations',
                rows: () => state.organizations,
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body, id) => stampedRecord(body, id),
                commit: rows => (state.cardTypes = rows),
                matches: (row, query) =>
                    contains(
                        withDefaultLanguage(row.localizations).name,
                        query.get('NameQuery')
                    ) &&
                    contains(row.productCode, query.get('ProductCodeQuery')),
                route: '/Employee/CardTypes',
                rows: () => state.cardTypes,
                toListItem: row => ({
                    ...row,
                    imageUrl: withDefaultLanguage(row.localizations).imageUrl,
                    name: withDefaultLanguage(row.localizations).name,
                }),
            },
            ALL_OPERATIONS
        ),
    ]
}
