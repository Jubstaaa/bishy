import type { EmployeeGetFortuneWheelsViewModel } from '@bishy/api'

import {
    formatDateTime,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { FORTUNE_WHEEL_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Row = EmployeeGetFortuneWheelsViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('probability', {
        enableSorting: false,
        header: t('backoffice.fortuneWheels.columns.probability'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.fortuneWheels.filters.probability'),
            },
        },
    }),
    column.accessor('amount', {
        enableSorting: false,
        header: t('backoffice.fortuneWheels.columns.amount'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.fortuneWheels.filters.amount'),
            },
        },
    }),
    column.accessor('sequence', {
        enableSorting: false,
        header: t('backoffice.fortuneWheels.columns.sequence'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.fortuneWheels.filters.sequence'),
            },
        },
    }),
    column.accessor('type', {
        cell: info => (
            <OptionLabel
                options={FORTUNE_WHEEL_TYPES}
                value={info.getValue()}
            />
        ),
        enableSorting: false,
        header: t('backoffice.fortuneWheels.columns.type'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.fortuneWheels.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.fortuneWheels.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.fortuneWheels.columns.createDate'),
    }),
]

export function FortuneWheelList() {
    return (
        <ResourceListPage<Row>
            basePath="/fortune-wheels"
            columns={columns}
            creatable
            resource="fortuneWheels"
            title={t('backoffice.fortuneWheels.title')}
        />
    )
}
