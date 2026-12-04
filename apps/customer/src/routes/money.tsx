import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

const AccountDetailsPage = lazyPage(
    () => import('@/pages/account/account-details-page'),
    'AccountDetailsPage'
)
const AccountsPage = lazyPage(
    () => import('@/pages/accounts/accounts-page'),
    'AccountsPage'
)
const CardDepositPage = lazyPage(
    () => import('@/pages/deposit/card-deposit-page'),
    'CardDepositPage'
)
const DepositPage = lazyPage(
    () => import('@/pages/deposit/deposit-page'),
    'DepositPage'
)
const DepositResultPage = lazyPage(
    () => import('@/pages/deposit/deposit-result-page'),
    'DepositResultPage'
)
const TransferDepositPage = lazyPage(
    () => import('@/pages/deposit/transfer-deposit-page'),
    'TransferDepositPage'
)
const BuyMetalPage = lazyPage(
    () => import('@/pages/metals/buy-metal-page'),
    'BuyMetalPage'
)
const SellMetalPage = lazyPage(
    () => import('@/pages/metals/sell-metal-page'),
    'SellMetalPage'
)
const ApproveRequestPage = lazyPage(
    () => import('@/pages/requests/approve-request-page'),
    'ApproveRequestPage'
)
const NewRequestPage = lazyPage(
    () => import('@/pages/requests/new-request-page'),
    'NewRequestPage'
)
const RequestDetailPage = lazyPage(
    () => import('@/pages/requests/request-detail-page'),
    'RequestDetailPage'
)
const RequestsPage = lazyPage(
    () => import('@/pages/requests/requests-page'),
    'RequestsPage'
)
const SendMoneyPage = lazyPage(
    () => import('@/pages/send/send-money-page'),
    'SendMoneyPage'
)
const TransactionDetailPage = lazyPage(
    () => import('@/pages/transactions/transaction-detail-page'),
    'TransactionDetailPage'
)
const TransactionsPage = lazyPage(
    () => import('@/pages/transactions/transactions-page'),
    'TransactionsPage'
)
const WithdrawPage = lazyPage(
    () => import('@/pages/withdraw/withdraw-page'),
    'WithdrawPage'
)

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
