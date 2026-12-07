import type { EmployeeGetContractedBankAccountsViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'

type Row = EmployeeGetContractedBankAccountsViewModel

const column = createColumnHelper<Row>()

const columns = [
    column.accessor('bankName', {
        enableSorting: false,
        header: t('backoffice.contractedBankAccounts.columns.bankName'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.contractedBankAccounts.filters.bankName'),
            },
        },
    }),
    column.accessor('accountHolder', {
        enableSorting: false,
        header: t('backoffice.contractedBankAccounts.columns.accountHolder'),
        meta: {
            filter: {
                kind: 'text',
                label: t(
                    'backoffice.contractedBankAccounts.filters.accountHolder'
                ),
            },
        },
    }),
    column.accessor('iban', {
        enableSorting: false,
        header: t('backoffice.contractedBankAccounts.columns.iban'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.contractedBankAccounts.filters.iban'),
            },
        },
    }),
    column.accessor('lightImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.contractedBankAccounts.columns.lightImageUrl'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.contractedBankAccounts.columns.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.contractedBankAccounts.filters.status')
            ),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.contractedBankAccounts.columns.createDate'),
    }),
]

export function ContractedBankAccountList() {
    return (
        <ResourceListPage<Row>
            basePath="/contracted-bank-accounts"
            columns={columns}
            creatable
            resource="contractedBankAccounts"
            title={t('backoffice.contractedBankAccounts.title')}
        />
    )
}
