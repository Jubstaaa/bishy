import type { EmployeeGetUserFortuneWheelsViewModel } from '@bishy/api'

import {
    dateRangeColumns,
    formatDateTime,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { FORTUNE_WHEEL_TYPES } from '@/enumOptions'
import { OptionLabel } from '@/OptionLabel'

type Row = EmployeeGetUserFortuneWheelsViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor(row => `${row.name ?? ''} ${row.surname ?? ''}`.trim(), {
        enableSorting: false,
        header: t('backoffice.userFortuneWheels.columns.fullName'),
        id: 'fullName',
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.userFortuneWheels.filters.fullName'),
            },
        },
    }),
    column.accessor('amount', {
        enableSorting: false,
        header: t('backoffice.userFortuneWheels.columns.amount'),
    }),
    column.accessor('type', {
        cell: info => (
            <OptionLabel
                options={FORTUNE_WHEEL_TYPES}
                value={info.getValue()}
            />
        ),
        enableSorting: false,
        header: t('backoffice.userFortuneWheels.columns.type'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.userFortuneWheels.filters.type'),
                options: FORTUNE_WHEEL_TYPES,
            },
        },
    }),
    column.accessor('expireDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.userFortuneWheels.columns.expireDate'),
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.userFortuneWheels.columns.createDate'),
    }),
    ...dateRangeColumns<Row>({
        from: t('dashboard.table.dateFrom'),
        to: t('dashboard.table.dateTo'),
    }),
]

export function UserFortuneWheelList() {
    return (
        <ResourceListPage<Row>
            basePath="/user-fortune-wheels"
            columns={columns}
            resource="userFortuneWheels"
            showable={false}
            title={t('backoffice.userFortuneWheels.title')}
        />
    )
}
