import type { EmployeeGetLogsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import {
    LOG_PLATFORMS,
    LOG_TYPES,
    TOKEN_TYPES,
    USER_TYPES,
} from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Log = EmployeeGetLogsViewModel

type TextColumn =
    | 'deviceName'
    | 'ipAddress'
    | 'method'
    | 'operatingSystem'
    | 'path'
    | 'requestId'
    | 'userAgent'

const column = createColumnHelper<Log>()

function textColumn(key: TextColumn) {
    return column.accessor(key, {
        enableSorting: false,
        header: t(`backoffice.logs.columns.${key}`),
        meta: {
            filter: {
                kind: 'text',
                label: t(`backoffice.logs.filters.${key}`),
            },
        },
    })
}

const columns = [
    column.accessor('date', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.logs.columns.date'),
    }),
    textColumn('method'),
    textColumn('path'),
    column.accessor('statusCode', {
        enableSorting: false,
        header: t('backoffice.logs.columns.statusCode'),
        meta: {
            filter: {
                kind: 'number',
                label: t('backoffice.logs.filters.statusCode'),
            },
        },
    }),
    column.accessor('logType', {
        cell: info => (
            <OptionLabel options={LOG_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.logs.columns.logType'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.logs.filters.logType'),
                options: LOG_TYPES,
            },
        },
    }),
    column.accessor('userType', {
        cell: info => (
            <OptionLabel options={USER_TYPES} value={info.getValue() ?? ''} />
        ),
        enableSorting: false,
        header: t('backoffice.logs.columns.userType'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.logs.filters.userType'),
                options: USER_TYPES,
            },
        },
    }),
    column.accessor(row => row.userId ?? '', {
        enableSorting: false,
        header: t('backoffice.logs.columns.userId'),
        id: 'userId',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.logs.filters.userId'),
            },
        },
    }),
    column.accessor('tokenType', {
        cell: info => (
            <OptionLabel options={TOKEN_TYPES} value={info.getValue() ?? ''} />
        ),
        enableSorting: false,
        header: t('backoffice.logs.columns.tokenType'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.logs.filters.tokenType'),
                options: TOKEN_TYPES,
            },
        },
    }),
    column.accessor('platformType', {
        cell: info => (
            <OptionLabel
                options={LOG_PLATFORMS}
                value={info.getValue() ?? ''}
            />
        ),
        enableSorting: false,
        header: t('backoffice.logs.columns.platformType'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.logs.filters.platformType'),
                options: LOG_PLATFORMS,
            },
        },
    }),
    textColumn('ipAddress'),
    textColumn('deviceName'),
    textColumn('operatingSystem'),
    textColumn('userAgent'),
    textColumn('requestId'),
    column.accessor('elapsedMilliseconds', {
        cell: info => String(info.getValue()),
        enableSorting: false,
        header: t('backoffice.logs.columns.elapsed'),
    }),
    ...dateRangeColumns<Log>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function LogList() {
    return (
        <ResourceListPage<Log>
            basePath="/logs"
            columns={columns}
            resource="logs"
            title={t('backoffice.logs.title')}
        />
    )
}
