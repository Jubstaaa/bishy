import { Gift, ShoppingBag } from 'lucide-react'

import type { MenuEntry } from '@/menu/types'

import { CURRENCY_TYPE } from '@/accounts'
import { t } from '@/copy'

const hasPoints: MenuEntry['when'] = ({ currencyTypes }) =>
    currencyTypes.has(CURRENCY_TYPE.point)

export const rewardEntries: MenuEntry[] = [
    {
        areas: ['home', 'menu'],
        description: t('customer.wheel.menuDescription'),
        icon: Gift,
        id: 'wheel',
        label: t('customer.wheel.title'),
        to: '/wheel',
        when: hasPoints,
    },
    {
        areas: ['home', 'menu'],
        description: t('customer.market.menuDescription'),
        icon: ShoppingBag,
        id: 'market',
        label: t('customer.market.title'),
        to: '/market',
        when: hasPoints,
    },
]
