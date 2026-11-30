import type { CommunicationCampaignFilter } from '@bishy/api'

import { formatDateTime, formatNumber } from '@bishy/dashboard'

import { t } from '@/copy'
import { TRANSACTION_TYPES } from '@/enumOptions'

const DATES = new Set<keyof CommunicationCampaignFilter>([
    'endCreateDate',
    'startCreateDate',
    'transactionEndDate',
    'transactionStartDate',
])

const LABELS: Record<keyof CommunicationCampaignFilter, string> = {
    currencyId: t('backoffice.campaigns.filterSummary.currency'),
    endCreateDate: t('backoffice.campaigns.filterSummary.createTo'),
    isFirstDepositCompleted: t(
        'backoffice.campaigns.filterSummary.firstDeposit'
    ),
    maxAccountBalance: t('backoffice.campaigns.filterSummary.balanceMax'),
    minAccountBalance: t('backoffice.campaigns.filterSummary.balanceMin'),
    startCreateDate: t('backoffice.campaigns.filterSummary.createFrom'),
    transactionEndDate: t(
        'backoffice.campaigns.filterSummary.transactionTo'
    ),
    transactionStartDate: t(
        'backoffice.campaigns.filterSummary.transactionFrom'
    ),
    transactionType: t('backoffice.campaigns.filterSummary.transactionType'),
}

export function campaignFilterItems(filter: CommunicationCampaignFilter) {
    return (
        Object.entries(filter) as [
            keyof CommunicationCampaignFilter,
            boolean | null | number | string | undefined,
        ][]
    )
        .filter(([, value]) => value !== null && value !== undefined)
        .map(([key, value]) => ({
            label: LABELS[key],
            value: display(key, value),
        }))
}

function display(
    key: keyof CommunicationCampaignFilter,
    value: boolean | null | number | string | undefined
): string {
    if (typeof value === 'boolean')
        return value
            ? t('backoffice.customerReports.filters.yes')
            : t('backoffice.customerReports.filters.no')
    if (typeof value === 'number')
        return key === 'transactionType'
            ? (TRANSACTION_TYPES.find(option => option.value === value)
                  ?.label ?? String(value))
            : formatNumber(value)
    if (typeof value === 'string')
        return DATES.has(key) ? formatDateTime(value) : value
    return '-'
}
