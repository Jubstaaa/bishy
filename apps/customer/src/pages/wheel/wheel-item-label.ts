import type { CustomerGetFortuneWheelsForCustomerViewModel } from '@bishy/api'

import { formatNumber } from '@bishy/dashboard'

import { t } from '@/copy'

export const WHEEL_TYPE = { pass: 0, reward: 1, tryAgain: 2 } as const

export function wheelItemLabel({
    amount,
    type,
}: CustomerGetFortuneWheelsForCustomerViewModel): string {
    if (type === WHEEL_TYPE.reward) return formatNumber(amount)
    return type === WHEEL_TYPE.pass
        ? t('customer.wheel.types.pass')
        : t('customer.wheel.types.tryAgain')
}
