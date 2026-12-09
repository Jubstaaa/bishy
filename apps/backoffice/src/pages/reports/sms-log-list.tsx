import type { EmployeeGetSmsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    filterOnlyColumn,
    formatDateTime,
    type ListScope,
    ResourceListPage,
    StatusChip,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { USER_TYPES } from '@/enum-options'
import { resources } from '@/resources'

type Sms = EmployeeGetSmsViewModel

const column = createColumnHelper<Sms>()

const columns = [
    column.accessor(row => `${row.name} ${row.surname}`, {
        enableSorting: false,
        header: t('backoffice.communicationLogs.columns.fullName'),
        id: 'fullName',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.communicationLogs.filters.fullName'),
            },
        },
    }),
    column.accessor('phone', {
        enableSorting: false,
        header: t('backoffice.communicationLogs.columns.phone'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.communicationLogs.filters.phone'),
            },
        },
    }),
    filterOnlyColumn<Sms>('email', {
        kind: 'text',
        label: t('backoffice.communicationLogs.filters.email'),
    }),
    filterOnlyColumn<Sms>('userType', {
        kind: 'select',
        label: t('backoffice.communicationLogs.filters.userType'),
        options: USER_TYPES,
    }),
    column.accessor('content', {
        enableSorting: false,
        header: t('backoffice.communicationLogs.columns.content'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.communicationLogs.filters.content'),
            },
            wrap: true,
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.communicationLogs.columns.date'),
    }),
    ...dateRangeColumns<Sms>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function SmsLogList({
    embedded = false,
    resource = 'smsLogs',
    scope,
}: {
    embedded?: boolean
    resource?: 'campaignSms' | 'smsLogs'
    scope?: ListScope
}) {
    return (
        <ResourceListPage<Sms>
            columns={columns}
            embedded={embedded}
            filtersCollapsed
            list={resources[resource].list}
            resource={resource}
            rowDialog={sms => ({
                items: [
                    {
                        label: t(
                            'backoffice.communicationLogs.columns.fullName'
                        ),
                        value: `${sms.name} ${sms.surname}`,
                    },
                    {
                        label: t('backoffice.communicationLogs.columns.phone'),
                        value: sms.phone,
                    },
                    {
                        label: t('backoffice.communicationLogs.columns.email'),
                        value: sms.email,
                    },
                    {
                        label: t('backoffice.communicationLogs.columns.date'),
                        value: formatDateTime(sms.createDate),
                    },
                    {
                        label: t('backoffice.communicationLogs.columns.status'),
                        value: <StatusChip status={sms.status} />,
                    },
                    {
                        label: t(
                            'backoffice.communicationLogs.columns.content'
                        ),
                        value: sms.content,
                    },
                ],
                title: t('backoffice.communicationLogs.sms.show'),
            })}
            {...(scope ? { scope } : {})}
            title={t('backoffice.communicationLogs.sms.title')}
        />
    )
}
