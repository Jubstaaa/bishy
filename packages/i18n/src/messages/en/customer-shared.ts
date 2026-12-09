import type { customerShared as source } from '../tr/customer-shared'
import type { Translated } from '../types'

export const customerShared = {
    appName: 'Bishy',
    home: {
        accounts: 'My accounts',
        availableBalance: '{amount} available',
        balance: 'Total balance',
        cards: 'My cards',
        cashback: {
            campaigns: 'Active campaigns',
            earned: 'Cashback earned this month',
            points: 'Points earned this month',
            title: 'Cashback',
        },
        flow: {
            caption:
                'This summary only includes recorded transactions, so it may be lower than your balance.',
            incoming: 'Incoming',
            outgoing: 'Outgoing',
            title: 'This month’s money flow',
        },
        greeting: 'Hi, {name}',
        quickActions: 'Quick actions',
        recent: 'Recent transactions',
        seeAll: 'See all',
        spending: {
            bills: 'Bill payments',
            physicalCard: 'Physical card',
            qr: 'QR payments',
            title: 'Where you spent this month',
            transfer: 'Money sent',
            virtualCard: 'Virtual card',
            withdraw: 'Withdrawals',
        },
        subtitle: 'Your account at a glance today.',
    },
    limits: {
        daily: 'Daily',
        description: 'Limits and transaction fees that apply to your account.',
        fees: 'Transaction fees',
        free: 'Free',
        limits: 'Account limits',
        menuDescription: 'View transaction fees and account limits.',
        monthly: 'Monthly',
        title: 'Fees and limits',
        unlimited: 'Unlimited',
    },
    menu: {
        description: 'Get to every section from here.',
        title: 'Menu',
    },
    nav: {
        cards: 'Cards',
        home: 'Home',
        limits: 'Limits',
        menu: 'Menu',
        profile: 'Profile',
        transactions: 'Transactions',
        transfers: 'Transfer',
    },
    transfers: {
        description: 'Send, request, add or withdraw money.',
        title: 'Transfer',
    },
} as const satisfies Translated<typeof source>
