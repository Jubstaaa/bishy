import type {
    EmployeeGetCardTypesViewModel,
    EmployeeGetCashbacksViewModel,
    EmployeeGetCurrenciesViewModel,
    EmployeeGetCustomerReportsViewModel,
} from '@bishy/api'
import type { FilterMetaOption } from '@bishy/dashboard'

import {
    dateRangeColumns,
    filterOnlyColumn,
    formatDateTime,
    numberRangeColumns,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { TRANSACTION_TYPES } from '@/enum-options'

export interface ReportFilterSources {
    cardTypes: EmployeeGetCardTypesViewModel[]
    cashbacks: EmployeeGetCashbacksViewModel[]
    currencies: EmployeeGetCurrenciesViewModel[]
}

type Report = EmployeeGetCustomerReportsViewModel

const column = createColumnHelper<Report>()

const YES_NO: FilterMetaOption[] = [
    { label: t('backoffice.customerReports.filters.yes'), value: true },
    { label: t('backoffice.customerReports.filters.no'), value: false },
]

const OPERATING_SYSTEMS: FilterMetaOption[] = [
    t('backoffice.operatingSystems.none'),
    t('backoffice.operatingSystems.ios'),
    t('backoffice.operatingSystems.android'),
    t('backoffice.operatingSystems.harmonyOs'),
    t('backoffice.operatingSystems.windows'),
    t('backoffice.operatingSystems.macOs'),
    t('backoffice.operatingSystems.linux'),
    t('backoffice.operatingSystems.chromeOs'),
].map((label, value) => ({ label, value }))

function remoteOptions<T extends { id: string }>(
    rows: T[],
    label: (row: T) => string
): FilterMetaOption[] {
    return rows.map(row => ({ label: label(row), value: row.id }))
}

function select(id: string, label: string, options: FilterMetaOption[]) {
    return filterOnlyColumn<Report>(id, { kind: 'select', label, options })
}

function yesNo(value: boolean) {
    return value
        ? t('backoffice.customerReports.filters.yes')
        : t('backoffice.customerReports.filters.no')
}

function yesNoFilter(label: string) {
    return { filter: { kind: 'select', label, options: YES_NO } } as const
}

const columns = [
    column.accessor(row => `${row.name} ${row.surname}`, {
        enableSorting: false,
        header: t('backoffice.customerReports.columns.name'),
        id: 'name',
    }),
    column.accessor('accountCode', {
        enableSorting: false,
        header: t('backoffice.customerReports.columns.accountCode'),
    }),
    column.accessor('phone', {
        enableSorting: false,
        header: t('backoffice.customerReports.columns.phone'),
    }),
    column.accessor('email', {
        enableSorting: false,
        header: t('backoffice.customerReports.columns.email'),
    }),
    column.accessor('identityNumber', {
        enableSorting: false,
        header: t('backoffice.customerReports.columns.identityNumber'),
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.customerReports.columns.createDate'),
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.customerReports.columns.status'),
        meta: {
            filter: statusFilter(
                t('backoffice.customerReports.filters.status')
            ),
        },
    }),
    column.accessor('hasSmsPermission', {
        cell: info => yesNo(info.getValue()),
        enableSorting: false,
        header: t('backoffice.customerReports.columns.smsPermission'),
        meta: yesNoFilter(
            t('backoffice.customerReports.filters.smsPermission')
        ),
    }),
    column.accessor('hasCard', {
        cell: info => yesNo(info.getValue()),
        enableSorting: false,
        header: t('backoffice.customerReports.columns.card'),
        meta: yesNoFilter(t('backoffice.customerReports.filters.card')),
    }),
]

export function customerReportColumns({
    cardTypes,
    cashbacks,
    currencies,
}: ReportFilterSources) {
    return [
        ...columns,
        select(
            'currencyId',
            t('backoffice.customerReports.filters.currency'),
            remoteOptions(currencies, row => row.title)
        ),
        select(
            'cardTypeId',
            t('backoffice.customerReports.filters.cardType'),
            remoteOptions(cardTypes, row => row.name)
        ),
        select(
            'cashbackId',
            t('backoffice.customerReports.filters.cashback'),
            remoteOptions(cashbacks, row => row.title)
        ),
        select(
            'isEmailVerified',
            t('backoffice.customerReports.filters.emailVerified'),
            YES_NO
        ),
        select(
            'isFirstDepositCompleted',
            t('backoffice.customerReports.filters.firstDeposit'),
            YES_NO
        ),
        select(
            'operatingSystem',
            t('backoffice.customerReports.filters.operatingSystem'),
            OPERATING_SYSTEMS
        ),
        select(
            'transactionType',
            t('backoffice.customerReports.filters.transactionType'),
            TRANSACTION_TYPES
        ),
        ...dateRangeColumns<Report>({
            from: t('backoffice.customerReports.filters.createFrom'),
            ids: { from: 'createFrom', to: 'createTo' },
            to: t('backoffice.customerReports.filters.createTo'),
        }),
        ...numberRangeColumns<Report>({
            from: t('backoffice.customerReports.filters.balanceMin'),
            ids: { from: 'balanceMin', to: 'balanceMax' },
            to: t('backoffice.customerReports.filters.balanceMax'),
        }),
        ...dateRangeColumns<Report>({
            from: t('backoffice.customerReports.filters.transactionFrom'),
            ids: { from: 'transactionFrom', to: 'transactionTo' },
            to: t('backoffice.customerReports.filters.transactionTo'),
        }),
        ...numberRangeColumns<Report>({
            from: t('backoffice.customerReports.filters.volumeMin'),
            ids: { from: 'volumeMin', to: 'volumeMax' },
            to: t('backoffice.customerReports.filters.volumeMax'),
        }),
    ]
}
