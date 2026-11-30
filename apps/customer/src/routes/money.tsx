import type { RouteObject } from 'react-router'

import { AccountDetailsPage } from '@/pages/account/AccountDetailsPage'
import { AccountsPage } from '@/pages/accounts/AccountsPage'
import { CardDepositPage } from '@/pages/deposit/CardDepositPage'
import { DepositPage } from '@/pages/deposit/DepositPage'
import { DepositResultPage } from '@/pages/deposit/DepositResultPage'
import { TransferDepositPage } from '@/pages/deposit/TransferDepositPage'
import { BuyMetalPage } from '@/pages/metals/BuyMetalPage'
import { SellMetalPage } from '@/pages/metals/SellMetalPage'
import { ApproveRequestPage } from '@/pages/requests/ApproveRequestPage'
import { NewRequestPage } from '@/pages/requests/NewRequestPage'
import { RequestDetailPage } from '@/pages/requests/RequestDetailPage'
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
    { element: <TransferDepositPage />, path: '/deposit/transfer' },
    { element: <CardDepositPage />, path: '/deposit/card' },
    { element: <DepositResultPage />, path: '/deposit/result' },
    { element: <RequestDetailPage />, path: '/requests/:id' },
    { element: <AccountDetailsPage />, path: '/account/details' },
    { element: <AccountsPage />, path: '/accounts' },
    { element: <BuyMetalPage />, path: '/metals/buy' },
    { element: <SellMetalPage />, path: '/metals/sell' },
    { element: <WithdrawPage />, path: '/withdraw' },
]
