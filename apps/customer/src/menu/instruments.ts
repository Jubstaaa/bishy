import { Bank, CreditCard01, Wallet01 } from '@untitledui/icons'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const instrumentEntries: MenuEntry[] = [
    {
        areas: ['home', 'menu'],
        description: t('customer.cards.menuDescription'),
        icon: CreditCard01,
        id: 'cards',
        label: t('customer.nav.cards'),
        to: '/cards',
    },
    {
        areas: ['menu'],
        description: t('customer.bankAccounts.menuDescription'),
        icon: Bank,
        id: 'bank-accounts',
        label: t('customer.bankAccounts.title'),
        to: '/bank-accounts',
    },
    {
        areas: ['menu'],
        description: t('customer.bankCards.menuDescription'),
        icon: Wallet01,
        id: 'bank-cards',
        label: t('customer.bankCards.title'),
        to: '/bank-cards',
    },
]
