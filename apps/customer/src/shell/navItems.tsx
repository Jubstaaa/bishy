import type { NavItem } from '@bishy/dashboard'

import { ArrowLeftRight, House, Menu, UserRound } from 'lucide-react'

import { t } from '@/copy'

const ICON_SIZE = 22

export const navItems: NavItem[] = [
    {
        icon: <House size={ICON_SIZE} />,
        label: t('customer.nav.home'),
        to: '/',
    },
    {
        icon: <ArrowLeftRight size={ICON_SIZE} />,
        label: t('customer.nav.transfers'),
        to: '/transfers',
    },
    {
        icon: <Menu size={ICON_SIZE} />,
        label: t('customer.nav.menu'),
        to: '/menu',
    },
    {
        icon: <UserRound size={ICON_SIZE} />,
        label: t('customer.nav.profile'),
        to: '/profile',
    },
]
