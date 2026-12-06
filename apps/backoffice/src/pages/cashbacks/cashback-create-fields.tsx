import type { Control } from 'react-hook-form'

import { SelectFormField, TextFormField } from '@bishy/dashboard'
import { useSelect } from '@refinedev/core'

import type { CashbackValues } from '@/pages/cashbacks/cashback-values'

import { t } from '@/copy'
import { DISCOUNT_TYPES } from '@/pages/cashbacks/cashback-options'

const PAGE = { pageSize: 100 }

export function CashbackCreateFields({
    control,
}: {
    control: Control<CashbackValues>
}) {
    const { options: organizations } = useSelect({
        optionLabel: 'name',
        optionValue: 'id',
        pagination: PAGE,
        resource: 'organizations',
    })
    const { options: currencies } = useSelect({
        optionLabel: 'title',
        optionValue: 'id',
        pagination: PAGE,
        resource: 'currencies',
    })
    return (
        <>
            <SelectFormField
                control={control}
                label={t('backoffice.cashbacks.columns.organization')}
                name="organizationId"
                options={organizations}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.cashbacks.columns.currency')}
                name="currencyId"
                options={currencies}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.cashbacks.columns.discountType')}
                name="discountType"
                options={DISCOUNT_TYPES}
            />
            <TextFormField
                control={control}
                label={t('backoffice.cashbacks.columns.maxDiscountAmount')}
                name="maxDiscountAmount"
                type="number"
            />
            <TextFormField
                control={control}
                label={t('backoffice.cashbacks.columns.maxUsageAmount')}
                name="maxUsageAmount"
                type="number"
            />
        </>
    )
}
