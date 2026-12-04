import type { EmployeeGetDashboardInfoViewModel } from '@bishy/api'
import type { KpiItem } from '@bishy/dashboard'
import type { ReactNode } from 'react'

import { formatMoney, formatNumber } from '@bishy/dashboard'
import {
    ArrowDown,
    ArrowLeftRight,
    ArrowUp,
    Ban,
    Banknote,
    CreditCard,
    Gift,
    QrCode,
    ShoppingBag,
    Undo2,
    UserCheck,
    UserPlus,
    Users,
    UserX,
    Wallet,
} from 'lucide-react'

import { t } from '@/copy'

type Info = EmployeeGetDashboardInfoViewModel

interface Tile {
    icon: ReactNode
    key: keyof Info
    money?: true
}

const ICON_SIZE = 16

const icon = (Icon: typeof Users) => <Icon size={ICON_SIZE} />

export const GENERAL_TILES: Tile[] = [
    { icon: icon(Users), key: 'totalUserCount' },
    { icon: icon(UserCheck), key: 'totalCompletedUserCount' },
    { icon: icon(UserX), key: 'totalUnCompletedUserCount' },
    { icon: icon(Wallet), key: 'totalBalanceInWallet', money: true },
]

export const DAILY_TILES: Tile[] = [
    { icon: icon(UserPlus), key: 'dailyUserCount' },
    { icon: icon(UserCheck), key: 'dailyNewCompletedUserCount' },
    { icon: icon(UserX), key: 'dailyNewUnCompletedUserCount' },
    { icon: icon(ArrowLeftRight), key: 'dailyTransferCount' },
    { icon: icon(Banknote), key: 'dailyTransferAmount', money: true },
    { icon: icon(ArrowDown), key: 'dailyDepositCount' },
    { icon: icon(Banknote), key: 'dailyDepositAmount', money: true },
    { icon: icon(ArrowUp), key: 'dailyWithdrawCount' },
    { icon: icon(Banknote), key: 'dailyWithdrawAmount', money: true },
    { icon: icon(Ban), key: 'dailyCancelCount' },
    { icon: icon(Banknote), key: 'dailyCancelAmount', money: true },
    { icon: icon(Undo2), key: 'dailyRefundCount' },
    { icon: icon(Banknote), key: 'dailyRefundAmount', money: true },
    { icon: icon(ShoppingBag), key: 'dailyPaymentCount' },
    { icon: icon(Banknote), key: 'dailyPaymentAmount', money: true },
    { icon: icon(Gift), key: 'dailyCashbackCount' },
    { icon: icon(Banknote), key: 'dailyCashbackAmount', money: true },
    { icon: icon(CreditCard), key: 'dailyCreatedVirtualCardCount' },
    { icon: icon(CreditCard), key: 'dailyVirtualCardPaymentCount' },
    {
        icon: icon(Banknote),
        key: 'dailyVirtualCardPaymentAmount',
        money: true,
    },
    { icon: icon(CreditCard), key: 'dailyCreatedPhysicalCardCount' },
    { icon: icon(CreditCard), key: 'dailyPhysicalCardPaymentCount' },
    {
        icon: icon(Banknote),
        key: 'dailyPhysicalCardPaymentAmount',
        money: true,
    },
    { icon: icon(QrCode), key: 'dailyQrPaymentCount' },
    { icon: icon(Banknote), key: 'dailyQrPaymentAmount', money: true },
]

export function tileItems(info: Info, tiles: Tile[]): KpiItem[] {
    return tiles.map(({ icon: tileIcon, key, money }) => ({
        icon: tileIcon,
        label: t(`backoffice.dashboard.tiles.${key}`),
        value: money ? formatMoney(info[key]) : formatNumber(info[key]),
    }))
}

export function tileRows(info: Info, tiles: Tile[]) {
    return tiles.map(({ key }) => ({
        label: t(`backoffice.dashboard.tiles.${key}`),
        value: info[key],
    }))
}
