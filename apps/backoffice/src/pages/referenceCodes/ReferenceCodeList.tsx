import type { EmployeeGetReferenceCodesViewModel } from '@bishy/api'

import {
    DataTable,
    formatDateTime,
    formatMoney,
    LinkButton,
    PageHeader,
    StatusChip,
    useDataTable,
} from '@bishy/dashboard'
import { CanAccess } from '@refinedev/core'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { statusFilter } from '@/pages/statusFilter'

type ReferenceCode = EmployeeGetReferenceCodesViewModel

const column = createColumnHelper<ReferenceCode>()

const columns = [
    column.accessor('code', {
        enableSorting: false,
        header: t('backoffice.referenceCodes.columns.code'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.referenceCodes.filters.code'),
            },
        },
    }),
    column.accessor('referrerAmount', {
        cell: info => formatMoney(info.getValue()),
        enableSorting: false,
        header: t('backoffice.referenceCodes.columns.referrerAmount'),
    }),
    column.accessor('referredAmount', {
        cell: info => formatMoney(info.getValue()),
        enableSorting: false,
        header: t('backoffice.referenceCodes.columns.referredAmount'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.referenceCodes.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.referenceCodes.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.referenceCodes.columns.createDate'),
    }),
]

export function ReferenceCodeList() {
    const tableProps = useDataTable<ReferenceCode>({
        columns,
        resource: 'referenceCodes',
    })
    return (
        <div className="flex flex-col gap-6">
            <PageHeader
                actions={
                    <CanAccess action="create" resource="referenceCodes">
                        <LinkButton
                            to="/reference-codes/create"
                            variant="primary">
                            {t('backoffice.common.create')}
                        </LinkButton>
                    </CanAccess>
                }
                title={t('backoffice.referenceCodes.title')}
            />
            <DataTable
                {...tableProps}
                label={t('backoffice.referenceCodes.title')}
                rowHref={({ id }) => `/reference-codes/show/${id}`}
            />
        </div>
    )
}
