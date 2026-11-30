import type { NavItem } from '@bishy/dashboard'

import { Home02, Menu02, SwitchHorizontal01, User01 } from '@untitledui/icons'

import { t } from '@/copy'

const ICON_SIZE = 22

export const navItems: NavItem[] = [
    {
        icon: <Home02 size={ICON_SIZE} />,
        label: t('customer.nav.home'),
        to: '/',
    },
    {
        icon: <SwitchHorizontal01 size={ICON_SIZE} />,
        label: t('customer.nav.transfers'),
        to: '/transfers',
    },
    {
        icon: <Menu02 size={ICON_SIZE} />,
        label: t('customer.nav.menu'),
        to: '/menu',
    },
    {
        icon: <User01 size={ICON_SIZE} />,
        label: t('customer.nav.profile'),
        to: '/profile',
    },
]
