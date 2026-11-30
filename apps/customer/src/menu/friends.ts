import { QrCode, ScanLine, ShieldBan, Users } from 'lucide-react'

import type { MenuEntry } from '@/menu/types'

import { t } from '@/copy'

export const friendEntries: MenuEntry[] = [
    {
        areas: ['home', 'menu'],
        description: t('customer.friends.menuDescription'),
        icon: Users,
        id: 'friends',
        label: t('customer.friends.title'),
        to: '/friends',
    },
    {
        areas: ['menu'],
        description: t('customer.qr.mine.menuDescription'),
        icon: QrCode,
        id: 'my-qr',
        label: t('customer.qr.mine.show'),
        to: '/friends/qr',
    },
    {
        areas: ['transfers', 'menu'],
        description: t('customer.qr.pay.menuDescription'),
        icon: ScanLine,
        id: 'pay-qr',
        label: t('customer.qr.pay.title'),
        to: '/pay/qr',
    },
    {
        areas: ['menu'],
        description: t('customer.blocked.menuDescription'),
        icon: ShieldBan,
        id: 'blocked',
        label: t('customer.blocked.title'),
        to: '/blocked',
    },
]
