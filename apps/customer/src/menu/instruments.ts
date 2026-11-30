import { CreditCard } from 'lucide-react'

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
]
