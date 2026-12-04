import { http, type HttpHandler } from 'msw'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

import { permissionGroups, sampleEmployee } from './access-fixtures'
import {
    collectionHandlers,
    contains,
    matchesNumber,
    stampedRecord,
    withDefaultLanguage,
} from './collection'

const ALL_OPERATIONS = ['create', 'remove', 'update'] as const

export function accessHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const common = { guarded, path }
    return [
        http.get(path('/Employee/Roles/Permissions'), () =>
            guarded(() => permissionGroups)
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body, id) => stampedRecord(body, id),
                commit: rows => (state.roles = rows),
                matches: (row, query) =>
                    contains(
                        withDefaultLanguage(row.localizations).name,
                        query.get('NameQuery')
                    ) && matchesNumber(row.userType, query.get('UserType')),
                route: '/Employee/Roles',
                rows: () => state.roles,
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
                build: (body: { roleId: string; userId: string }, id) => ({
                    ...sampleEmployee,
                    ...body,
                    createDate: new Date().toISOString(),
                    id,
                    name: 'Yeni',
                    surname: 'Çalışan',
                }),
                commit: rows => (state.employees = rows),
                matches: (row, query) =>
                    contains(
                        `${row.name} ${row.surname}`,
                        query.get('FullNameQuery')
                    ) && contains(row.roleName, query.get('RoleNameQuery')),
                route: '/Employee/Employees',
                rows: () => state.employees,
            },
            ALL_OPERATIONS
        ),
    ]
}
