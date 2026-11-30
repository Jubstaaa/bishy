import { File06, Mail01, UsersEdit } from '@untitledui/icons'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const accountEntries: MenuEntry[] = [
    {
        areas: ['menu'],
        description: t('customer.account.hub.menuDescription'),
        icon: UsersEdit,
        id: 'account-settings',
        label: t('customer.account.hub.title'),
        to: '/profile/account',
    },
    {
        areas: ['home', 'menu'],
        description: t('customer.verifyEmail.description'),
        icon: Mail01,
        id: 'verify-email',
        label: t('customer.verifyEmail.title'),
        to: '/profile/verify-email',
        when: ({ profile }) => !profile.isEmailVerified,
    },
    {
        areas: ['menu'],
        description: t('customer.account.agreements.menuDescription'),
        icon: File06,
        id: 'agreements',
        label: t('customer.account.agreements.title'),
        to: '/profile/agreements',
    },
]
