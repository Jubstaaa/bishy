import type { NavItem } from '@bishy/dashboard'

import { CreditCard, Gauge, House, ReceiptText, UserRound } from 'lucide-react'

import { t } from '@/copy'

const ICON_SIZE = 22

export const navItems: NavItem[] = [
    {
        icon: <House size={ICON_SIZE} />,
        label: t('customer.nav.home'),
        to: '/',
    },
    {
        icon: <CreditCard size={ICON_SIZE} />,
        label: t('customer.nav.cards'),
        to: '/cards',
    },
    {
        icon: <ReceiptText size={ICON_SIZE} />,
        label: t('customer.nav.transactions'),
        to: '/transactions',
    },
    {
        icon: <Gauge size={ICON_SIZE} />,
        label: t('customer.nav.limits'),
        to: '/limits',
    },
    {
        icon: <UserRound size={ICON_SIZE} />,
        label: t('customer.nav.profile'),
        to: '/profile',
    },
]
