import type { EmployeeGetDashboardInfoViewModel } from '@bishy/api'
import type { ChartDatum } from '@bishy/dashboard'

import { t } from '@/copy'

type Info = EmployeeGetDashboardInfoViewModel

const TYPES = [
    'deposit',
    'withdraw',
    'transfer',
    'payment',
    'refund',
    'cancel',
    'cashback',
] as const

type TransactionType = (typeof TYPES)[number]

const AMOUNT_KEYS = {
    cancel: 'dailyCancelAmount',
    cashback: 'dailyCashbackAmount',
    deposit: 'dailyDepositAmount',
    payment: 'dailyPaymentAmount',
    refund: 'dailyRefundAmount',
    transfer: 'dailyTransferAmount',
    withdraw: 'dailyWithdrawAmount',
} as const satisfies Record<TransactionType, keyof Info>

const COUNT_KEYS = {
    cancel: 'dailyCancelCount',
    cashback: 'dailyCashbackCount',
    deposit: 'dailyDepositCount',
    payment: 'dailyPaymentCount',
    refund: 'dailyRefundCount',
    transfer: 'dailyTransferCount',
    withdraw: 'dailyWithdrawCount',
} as const satisfies Record<TransactionType, keyof Info>

export function amountChart(info: Info): ChartDatum[] {
    return byType(info, AMOUNT_KEYS)
}

export function countChart(info: Info): ChartDatum[] {
    return byType(info, COUNT_KEYS)
}

export function userChart(info: Info): ChartDatum[] {
    return [
        {
            key: 'completed',
            label: t('backoffice.dashboard.charts.users.completed'),
            value: info.totalCompletedUserCount,
        },
        {
            key: 'uncompleted',
            label: t('backoffice.dashboard.charts.users.uncompleted'),
            value: info.totalUnCompletedUserCount,
        },
    ]
}

function byType(
    info: Info,
    keys: Record<TransactionType, keyof Info>
): ChartDatum[] {
    return TYPES.map(type => ({
        key: type,
        label: t(`backoffice.dashboard.charts.types.${type}`),
        value: info[keys[type]],
    }))
}
