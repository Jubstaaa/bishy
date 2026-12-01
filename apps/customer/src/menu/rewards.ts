import { Gift01, ShoppingBag01 } from '@untitledui/icons'

import type { MenuEntry } from '@/menu/types'

import { CURRENCY_TYPE } from '@/accounts'
import { t } from '@/copy'

const hasPoints: MenuEntry['when'] = ({ currencyTypes }) =>
    currencyTypes.has(CURRENCY_TYPE.point)

export const rewardEntries: MenuEntry[] = [
    {
        areas: ['home', 'menu'],
        description: t('customer.wheel.menuDescription'),
        icon: Gift01,
        id: 'wheel',
        label: t('customer.wheel.title'),
        to: '/wheel',
        when: hasPoints,
    },
    {
        areas: ['home', 'menu'],
        description: t('customer.market.menuDescription'),
        icon: ShoppingBag01,
        id: 'market',
        label: t('customer.market.title'),
        to: '/market',
        when: hasPoints,
    },
]
