import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

const BankAccountFormPage = lazyPage(
    () => import('@/pages/bankAccounts/BankAccountFormPage'),
    'BankAccountFormPage'
)
const BankAccountsPage = lazyPage(
    () => import('@/pages/bankAccounts/BankAccountsPage'),
    'BankAccountsPage'
)
const BankCardFormPage = lazyPage(
    () => import('@/pages/bankCards/BankCardFormPage'),
    'BankCardFormPage'
)
const BankCardsPage = lazyPage(
    () => import('@/pages/bankCards/BankCardsPage'),
    'BankCardsPage'
)
const CardActivationPage = lazyPage(
    () => import('@/pages/cards/CardActivationPage'),
    'CardActivationPage'
)
const CardCreatePage = lazyPage(
    () => import('@/pages/cards/CardCreatePage'),
    'CardCreatePage'
)
const CardDetailPage = lazyPage(
    () => import('@/pages/cards/CardDetailPage'),
    'CardDetailPage'
)
const CardsPage = lazyPage(() => import('@/pages/cards/CardsPage'), 'CardsPage')

export const instrumentRoutes: RouteObject[] = [
    { element: <CardsPage />, path: '/cards' },
    { element: <CardCreatePage />, path: '/cards/new' },
    { element: <CardActivationPage />, path: '/cards/activate' },
    { element: <CardDetailPage />, path: '/cards/:id' },
    { element: <BankAccountsPage />, path: '/bank-accounts' },
    { element: <BankAccountFormPage />, path: '/bank-accounts/new' },
    { element: <BankAccountFormPage />, path: '/bank-accounts/:id' },
    { element: <BankCardsPage />, path: '/bank-cards' },
    { element: <BankCardFormPage />, path: '/bank-cards/new' },
    { element: <BankCardFormPage />, path: '/bank-cards/:id' },
]
