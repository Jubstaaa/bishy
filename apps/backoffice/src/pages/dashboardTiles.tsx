import type { EmployeeGetDashboardInfoViewModel } from '@bishy/api'
import type { KpiItem } from '@bishy/dashboard'
import type { ReactNode } from 'react'

import { formatMoney, formatNumber } from '@bishy/dashboard'
import {
    ArrowDown,
    ArrowUp,
    BankNote01,
    CreditCard01,
    Gift01,
    QrCode01,
    ReverseLeft,
    ShoppingBag01,
    SlashCircle01,
    SwitchHorizontal01,
    UserCheck01,
    UserPlus01,
    Users01,
    UserX01,
    Wallet01,
} from '@untitledui/icons'

import { t } from '@/copy'

type Info = EmployeeGetDashboardInfoViewModel

interface Tile {
    icon: ReactNode
    key: keyof Info
    money?: true
}

const ICON_SIZE = 16

const icon = (Icon: typeof Users01) => <Icon size={ICON_SIZE} />

export const GENERAL_TILES: Tile[] = [
    { icon: icon(Users01), key: 'totalUserCount' },
    { icon: icon(UserCheck01), key: 'totalCompletedUserCount' },
    { icon: icon(UserX01), key: 'totalUnCompletedUserCount' },
    { icon: icon(Wallet01), key: 'totalBalanceInWallet', money: true },
]

export const DAILY_TILES: Tile[] = [
    { icon: icon(UserPlus01), key: 'dailyUserCount' },
    { icon: icon(UserCheck01), key: 'dailyNewCompletedUserCount' },
    { icon: icon(UserX01), key: 'dailyNewUnCompletedUserCount' },
    { icon: icon(SwitchHorizontal01), key: 'dailyTransferCount' },
    { icon: icon(BankNote01), key: 'dailyTransferAmount', money: true },
    { icon: icon(ArrowDown), key: 'dailyDepositCount' },
    { icon: icon(BankNote01), key: 'dailyDepositAmount', money: true },
    { icon: icon(ArrowUp), key: 'dailyWithdrawCount' },
    { icon: icon(BankNote01), key: 'dailyWithdrawAmount', money: true },
    { icon: icon(SlashCircle01), key: 'dailyCancelCount' },
    { icon: icon(BankNote01), key: 'dailyCancelAmount', money: true },
    { icon: icon(ReverseLeft), key: 'dailyRefundCount' },
    { icon: icon(BankNote01), key: 'dailyRefundAmount', money: true },
    { icon: icon(ShoppingBag01), key: 'dailyPaymentCount' },
    { icon: icon(BankNote01), key: 'dailyPaymentAmount', money: true },
    { icon: icon(Gift01), key: 'dailyCashbackCount' },
    { icon: icon(BankNote01), key: 'dailyCashbackAmount', money: true },
    { icon: icon(CreditCard01), key: 'dailyCreatedVirtualCardCount' },
    { icon: icon(CreditCard01), key: 'dailyVirtualCardPaymentCount' },
    {
        icon: icon(BankNote01),
        key: 'dailyVirtualCardPaymentAmount',
        money: true,
    },
    { icon: icon(CreditCard01), key: 'dailyCreatedPhysicalCardCount' },
    { icon: icon(CreditCard01), key: 'dailyPhysicalCardPaymentCount' },
    {
        icon: icon(BankNote01),
        key: 'dailyPhysicalCardPaymentAmount',
        money: true,
    },
    { icon: icon(QrCode01), key: 'dailyQrPaymentCount' },
    { icon: icon(BankNote01), key: 'dailyQrPaymentAmount', money: true },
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
