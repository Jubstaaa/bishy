import { lazyPage } from '@bishy/dashboard'
import type { RouteObject } from 'react-router'

const AccountDetailsPage = lazyPage(() => import('@/pages/account/AccountDetailsPage'), 'AccountDetailsPage')
const AccountsPage = lazyPage(() => import('@/pages/accounts/AccountsPage'), 'AccountsPage')
const CardDepositPage = lazyPage(() => import('@/pages/deposit/CardDepositPage'), 'CardDepositPage')
const DepositPage = lazyPage(() => import('@/pages/deposit/DepositPage'), 'DepositPage')
const DepositResultPage = lazyPage(() => import('@/pages/deposit/DepositResultPage'), 'DepositResultPage')
const TransferDepositPage = lazyPage(() => import('@/pages/deposit/TransferDepositPage'), 'TransferDepositPage')
const BuyMetalPage = lazyPage(() => import('@/pages/metals/BuyMetalPage'), 'BuyMetalPage')
const SellMetalPage = lazyPage(() => import('@/pages/metals/SellMetalPage'), 'SellMetalPage')
const ApproveRequestPage = lazyPage(() => import('@/pages/requests/ApproveRequestPage'), 'ApproveRequestPage')
const NewRequestPage = lazyPage(() => import('@/pages/requests/NewRequestPage'), 'NewRequestPage')
const RequestDetailPage = lazyPage(() => import('@/pages/requests/RequestDetailPage'), 'RequestDetailPage')
const RequestsPage = lazyPage(() => import('@/pages/requests/RequestsPage'), 'RequestsPage')
const SendMoneyPage = lazyPage(() => import('@/pages/send/SendMoneyPage'), 'SendMoneyPage')
const TransactionDetailPage = lazyPage(() => import('@/pages/transactions/TransactionDetailPage'), 'TransactionDetailPage')
const TransactionsPage = lazyPage(() => import('@/pages/transactions/TransactionsPage'), 'TransactionsPage')
const WithdrawPage = lazyPage(() => import('@/pages/withdraw/WithdrawPage'), 'WithdrawPage')

<<<<<<< HEAD
=======
const AccountDetailsPage = lazyPage(
    () => import('@/pages/account/AccountDetailsPage'),
    'AccountDetailsPage'
)
const CardDepositPage = lazyPage(
    () => import('@/pages/deposit/CardDepositPage'),
    'CardDepositPage'
)
const DepositPage = lazyPage(
    () => import('@/pages/deposit/DepositPage'),
    'DepositPage'
)
const DepositResultPage = lazyPage(
    () => import('@/pages/deposit/DepositResultPage'),
    'DepositResultPage'
)
const TransferDepositPage = lazyPage(
    () => import('@/pages/deposit/TransferDepositPage'),
    'TransferDepositPage'
)
const ApproveRequestPage = lazyPage(
    () => import('@/pages/requests/ApproveRequestPage'),
    'ApproveRequestPage'
)
const NewRequestPage = lazyPage(
    () => import('@/pages/requests/NewRequestPage'),
    'NewRequestPage'
)
const RequestDetailPage = lazyPage(
    () => import('@/pages/requests/RequestDetailPage'),
    'RequestDetailPage'
)
const RequestsPage = lazyPage(
    () => import('@/pages/requests/RequestsPage'),
    'RequestsPage'
)
const SendMoneyPage = lazyPage(
    () => import('@/pages/send/SendMoneyPage'),
    'SendMoneyPage'
)
const TransactionDetailPage = lazyPage(
    () => import('@/pages/transactions/TransactionDetailPage'),
    'TransactionDetailPage'
)
const TransactionsPage = lazyPage(
    () => import('@/pages/transactions/TransactionsPage'),
    'TransactionsPage'
)
const WithdrawPage = lazyPage(
    () => import('@/pages/withdraw/WithdrawPage'),
    'WithdrawPage'
)
>>>>>>> f839fce (perf(customer): split pages into lazy chunks and vendors into stable chunks)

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
