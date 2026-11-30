import type { RouteObject } from 'react-router'

import { DepositPage } from '@/pages/deposit/DepositPage'
import { ApproveRequestPage } from '@/pages/requests/ApproveRequestPage'
import { NewRequestPage } from '@/pages/requests/NewRequestPage'
import { RequestsPage } from '@/pages/requests/RequestsPage'
import { SendMoneyPage } from '@/pages/send/SendMoneyPage'
import { TransactionDetailPage } from '@/pages/transactions/TransactionDetailPage'
import { TransactionsPage } from '@/pages/transactions/TransactionsPage'
import { WithdrawPage } from '@/pages/withdraw/WithdrawPage'

export const moneyRoutes: RouteObject[] = [
    { element: <TransactionsPage />, path: '/transactions' },
    { element: <TransactionDetailPage />, path: '/transactions/:id' },
    { element: <RequestsPage />, path: '/requests' },
    { element: <NewRequestPage />, path: '/requests/new' },
    { element: <ApproveRequestPage />, path: '/requests/:id/approve' },
    { element: <SendMoneyPage />, path: '/send' },
    { element: <DepositPage />, path: '/deposit' },
    { element: <WithdrawPage />, path: '/withdraw' },
]
