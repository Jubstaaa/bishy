import { QrCode01, Scan, ShieldOff, Users01 } from '@untitledui/icons'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const friendEntries: MenuEntry[] = [
    {
        areas: ['home', 'menu'],
        description: t('customer.friends.menuDescription'),
        icon: Users01,
        id: 'friends',
        label: t('customer.friends.title'),
        to: '/friends',
    },
    {
        areas: ['menu'],
        description: t('customer.qr.mine.menuDescription'),
        icon: QrCode01,
        id: 'my-qr',
        label: t('customer.qr.mine.show'),
        to: '/friends/qr',
    },
    {
        areas: ['transfers', 'menu'],
        description: t('customer.qr.pay.menuDescription'),
        icon: Scan,
        id: 'pay-qr',
        label: t('customer.qr.pay.title'),
        to: '/pay/qr',
    },
    {
        areas: ['menu'],
        description: t('customer.blocked.menuDescription'),
        icon: ShieldOff,
        id: 'blocked',
        label: t('customer.blocked.title'),
        to: '/blocked',
    },
]
