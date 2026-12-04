import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

const BankAccountFormPage = lazyPage(
    () => import('@/pages/bank-accounts/BankAccountFormPage'),
    'BankAccountFormPage'
)
const BankAccountsPage = lazyPage(
    () => import('@/pages/bank-accounts/BankAccountsPage'),
    'BankAccountsPage'
)
const BankCardFormPage = lazyPage(
    () => import('@/pages/bank-cards/BankCardFormPage'),
    'BankCardFormPage'
)
const BankCardsPage = lazyPage(
    () => import('@/pages/bank-cards/BankCardsPage'),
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
