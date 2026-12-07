import type { EmployeeGetContactsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    filterOnlyColumn,
    formatDateTime,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Contact = EmployeeGetContactsViewModel

const column = createColumnHelper<Contact>()

const columns = [
    column.accessor('fullName', {
        enableSorting: false,
        header: t('backoffice.contacts.columns.name'),
        id: 'name',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.contacts.filters.name'),
            },
        },
    }),
    column.accessor('email', {
        enableSorting: false,
        header: t('backoffice.contacts.columns.email'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.contacts.filters.email'),
            },
        },
    }),
    column.accessor('phone', {
        enableSorting: false,
        header: t('backoffice.contacts.columns.phone'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.contacts.filters.phone'),
            },
        },
    }),
    column.accessor('subject', {
        enableSorting: false,
        header: t('backoffice.contacts.columns.subject'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.contacts.filters.subject'),
            },
        },
    }),
    filterOnlyColumn<Contact>('message', {
        kind: 'text',
        label: t('backoffice.contacts.filters.message'),
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.contacts.columns.createDate'),
    }),
    ...dateRangeColumns<Contact>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function ContactList() {
    return (
        <ResourceListPage<Contact>
            basePath="/contacts"
            columns={columns}
            resource="contacts"
            title={t('backoffice.contacts.title')}
        />
    )
}
