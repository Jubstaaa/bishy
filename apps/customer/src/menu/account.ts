import { FileText, MailCheck, UserCog } from 'lucide-react'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const accountEntries: MenuEntry[] = [
    {
        areas: ['menu'],
        description: t('customer.account.hub.menuDescription'),
        icon: UserCog,
        id: 'account-settings',
        label: t('customer.account.hub.title'),
        to: '/profile/account',
    },
    {
        areas: ['home', 'menu'],
        description: t('customer.verifyEmail.description'),
        icon: MailCheck,
        id: 'verify-email',
        label: t('customer.verifyEmail.title'),
        to: '/profile/verify-email',
        when: ({ profile }) => !profile.isEmailVerified,
    },
    {
        areas: ['menu'],
        description: t('customer.account.agreements.menuDescription'),
        icon: FileText,
        id: 'agreements',
        label: t('customer.account.agreements.title'),
        to: '/profile/agreements',
    },
]
