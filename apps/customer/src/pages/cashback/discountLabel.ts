import type { CustomerGetCashbacksForCustomerViewModel } from '@bishy/api'

import { formatAmount, formatNumber } from '@bishy/dashboard'

export function discountLabel({
    currency,
    discount,
    discountType,
}: CustomerGetCashbacksForCustomerViewModel): string {
    return discountType === 0
        ? `%${formatNumber(discount)}`
        : formatAmount(discount, currency)
}
