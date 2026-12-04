import type { EmployeeGetTransactionsViewModel } from '@bishy/api'

import { accounts, TRY_CURRENCY } from './fixtures'

export type TransactionRow = EmployeeGetTransactionsViewModel & {
    accountId: string
}

const accountId = accounts[0]?.id ?? ''

export const transactions: TransactionRow[] = [
    {
        accountId,
        amount: 500,
        channelType: 1,
        createDate: '2026-06-10T09:00:00Z',
        currency: TRY_CURRENCY,
        date: '2026-06-10T09:00:00Z',
        description: 'Maaş yatırma',
        fee: 0,
        id: 'd1000000-0000-4000-8000-000000000001',
        receiverBalance: 750.5,
        receiverName: 'Mehmet Yılmaz',
        senderBalance: 0,
        senderName: 'Bishy Market A.Ş.',
        status: 0,
        type: 4,
    },
    {
        accountId,
        amount: 75.25,
        channelType: 5,
        createDate: '2026-06-11T09:00:00Z',
        currency: TRY_CURRENCY,
        date: '2026-06-11T09:00:00Z',
        description: 'Kahve Dünyası',
        fee: 1.5,
        id: 'd1000000-0000-4000-8000-000000000002',
        receiverBalance: 10,
        receiverName: 'Kahve Dünyası',
        senderBalance: 675.25,
        senderName: 'Mehmet Yılmaz',
        status: 0,
        type: 3,
    },
]
