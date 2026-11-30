import {
    FileText,
    HandCoins,
    Landmark,
    ReceiptText,
    Send,
    Wallet,
} from 'lucide-react'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const moneyEntries: MenuEntry[] = [
    {
        areas: ['home', 'transfers'],
        icon: Send,
        id: 'send',
        label: t('customer.send.title'),
        to: '/send',
    },
    {
        areas: ['home', 'transfers'],
        icon: HandCoins,
        id: 'requests',
        label: t('customer.requests.title'),
        to: '/requests',
    },
    {
        areas: ['home', 'transfers'],
        icon: Landmark,
        id: 'deposit',
        label: t('customer.deposit.title'),
        to: '/deposit',
    },
    {
        areas: ['home', 'transfers'],
        icon: Wallet,
        id: 'withdraw',
        label: t('customer.withdraw.title'),
        to: '/withdraw',
    },
    {
        areas: ['home', 'menu'],
        description: t('customer.transactions.menuDescription'),
        icon: ReceiptText,
        id: 'transactions',
        label: t('customer.nav.transactions'),
        to: '/transactions',
    },
    {
        areas: ['menu'],
        description: t('customer.accountDetails.menuDescription'),
        icon: FileText,
        id: 'account-details',
        label: t('customer.accountDetails.title'),
        to: '/account/details',
    },
]
