import {
    Bank,
    Coins01,
    CoinsHand,
    File06,
    LayersThree01,
    Receipt,
    Send01,
    Wallet01,
} from '@untitledui/icons'

import type { MenuEntry } from '@/menu/types'

import { CURRENCY_TYPE } from '@/accounts'
import { t } from '@/copy'

export const moneyEntries: MenuEntry[] = [
    {
        areas: ['home', 'transfers'],
        icon: Send01,
        id: 'send',
        label: t('customer.send.title'),
        to: '/send',
    },
    {
        areas: ['home', 'transfers'],
        icon: CoinsHand,
        id: 'requests',
        label: t('customer.requests.title'),
        to: '/requests',
    },
    {
        areas: ['home', 'transfers'],
        icon: Bank,
        id: 'deposit',
        label: t('customer.deposit.title'),
        to: '/deposit',
    },
    {
        areas: ['home', 'transfers'],
        icon: Wallet01,
        id: 'withdraw',
        label: t('customer.withdraw.title'),
        to: '/withdraw',
    },
    {
        areas: ['home', 'menu'],
        description: t('customer.transactions.menuDescription'),
        icon: Receipt,
        id: 'transactions',
        label: t('customer.nav.transactions'),
        to: '/transactions',
    },
    {
        areas: ['menu'],
        description: t('customer.accountDetails.menuDescription'),
        icon: File06,
        id: 'account-details',
        label: t('customer.accountDetails.title'),
        to: '/account/details',
    },
    {
        areas: ['menu'],
        description: t('customer.accounts.menuDescription'),
        icon: LayersThree01,
        id: 'accounts',
        label: t('customer.accounts.title'),
        to: '/accounts',
    },
    {
        areas: ['transfers'],
        description: t('customer.metals.buy.description'),
        icon: Coins01,
        id: 'metals-buy',
        label: t('customer.metals.buy.title'),
        to: '/metals/buy',
        when: ({ currencyTypes }) =>
            currencyTypes.has(CURRENCY_TYPE.preciousMetal),
    },
    {
        areas: ['transfers'],
        description: t('customer.metals.sell.description'),
        icon: Coins01,
        id: 'metals-sell',
        label: t('customer.metals.sell.title'),
        to: '/metals/sell',
        when: ({ currencyTypes }) =>
            currencyTypes.has(CURRENCY_TYPE.preciousMetal),
    },
]
