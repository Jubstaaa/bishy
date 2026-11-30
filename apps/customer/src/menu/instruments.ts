import { CreditCard, Landmark, Wallet } from 'lucide-react'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const instrumentEntries: MenuEntry[] = [
    {
        areas: ['home', 'menu'],
        description: t('customer.cards.menuDescription'),
        icon: CreditCard,
        id: 'cards',
        label: t('customer.nav.cards'),
        to: '/cards',
    },
    {
        areas: ['menu'],
        description: t('customer.bankAccounts.menuDescription'),
        icon: Landmark,
        id: 'bank-accounts',
        label: t('customer.bankAccounts.title'),
        to: '/bank-accounts',
    },
    {
        areas: ['menu'],
        description: t('customer.bankCards.menuDescription'),
        icon: Wallet,
        id: 'bank-cards',
        label: t('customer.bankCards.title'),
        to: '/bank-cards',
    },
]
