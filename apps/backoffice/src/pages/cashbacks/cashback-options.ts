import { CampaignUsageAmountType, DiscountType } from '@bishy/api'
import { enumOptions } from '@bishy/dashboard'

import { t } from '@/copy'

export const DISCOUNT_TYPES = enumOptions(DiscountType, {
    AMOUNT: t('backoffice.cashbacks.discountTypes.amount'),
    PERCENTAGE: t('backoffice.cashbacks.discountTypes.percentage'),
})

export const USAGE_AMOUNT_TYPES = enumOptions(CampaignUsageAmountType, {
    GENARAL: t('backoffice.cashbacks.usageAmountTypes.general'),
    INDIVIDUAL: t('backoffice.cashbacks.usageAmountTypes.individual'),
})
