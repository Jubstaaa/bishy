import type { EmployeeGetCashbackByIdViewModel } from '@bishy/api'

import {
    formatAmount,
    formatDateTime,
    formatDiscount,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { USAGE_AMOUNT_TYPES } from '@/pages/cashbacks/cashback-options'

const MISSING = '-'

export function CashbackShow() {
    return (
        <ShowPage<EmployeeGetCashbackByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/cashbacks"
                    deletable
                    editable
                    id={id}
                    resource="cashbacks"
                />
            )}
            items={cashback => [
                {
                    label: t('backoffice.cashbacks.columns.discount'),
                    value: formatDiscount(cashback),
                },
                {
                    label: t('backoffice.cashbacks.columns.profit'),
                    value: formatAmount(cashback.profit, cashback.currency),
                },
                {
                    label: t('backoffice.cashbacks.columns.maxDiscountAmount'),
                    value:
                        cashback.maxDiscountAmount == null
                            ? MISSING
                            : formatAmount(
                                  cashback.maxDiscountAmount,
                                  cashback.currency
                              ),
                },
                {
                    label: t('backoffice.cashbacks.columns.maxUsageAmount'),
                    value: cashback.maxUsageAmount ?? MISSING,
                },
                {
                    label: t('backoffice.cashbacks.columns.usageAmountType'),
                    value: USAGE_AMOUNT_TYPES.find(
                        ({ value }) =>
                            value === cashback.campaignUsageAmountType
                    )?.label,
                },
                {
                    label: t('backoffice.cashbacks.columns.currency'),
                    value: cashback.currency.title,
                },
                {
                    label: t('backoffice.cashbacks.columns.veParaCashbackId'),
                    value: cashback.veParaCashbackId ?? MISSING,
                },
                {
                    label: t('backoffice.cashbacks.columns.sequence'),
                    value: cashback.sequence,
                },
                {
                    label: t('backoffice.cashbacks.columns.startDate'),
                    value: formatDateTime(cashback.startDate),
                },
                {
                    label: t('backoffice.cashbacks.columns.endDate'),
                    value: formatDateTime(cashback.endDate),
                },
                {
                    label: t('backoffice.cashbacks.columns.status'),
                    value: <StatusChip status={cashback.status} />,
                },
                {
                    label: t('backoffice.cashbacks.columns.createDate'),
                    value: formatDateTime(cashback.createDate),
                },
                ...localizedItems(cashback.localizations, [
                    {
                        label: t('backoffice.cashbacks.columns.title'),
                        name: 'title',
                    },
                    {
                        label: t('backoffice.cashbacks.columns.description'),
                        name: 'description',
                    },
                    {
                        label: t('backoffice.cashbacks.columns.termsOfUse'),
                        name: 'termsOfUse',
                    },
                ]),
            ]}
            title={t('backoffice.cashbacks.show.title')}
        />
    )
}
