import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

const BankAccountFormPage = lazyPage(
    () => import('@/pages/bank-accounts/bank-account-form-page'),
    'BankAccountFormPage'
)
const BankAccountsPage = lazyPage(
    () => import('@/pages/bank-accounts/bank-accounts-page'),
    'BankAccountsPage'
)
const BankCardFormPage = lazyPage(
    () => import('@/pages/bank-cards/bank-card-form-page'),
    'BankCardFormPage'
)
const BankCardsPage = lazyPage(
    () => import('@/pages/bank-cards/bank-cards-page'),
    'BankCardsPage'
)
const CardActivationPage = lazyPage(
    () => import('@/pages/cards/card-activation-page'),
    'CardActivationPage'
)
const CardCreatePage = lazyPage(
    () => import('@/pages/cards/card-create-page'),
    'CardCreatePage'
)
const CardDetailPage = lazyPage(
    () => import('@/pages/cards/card-detail-page'),
    'CardDetailPage'
)
const CardsPage = lazyPage(
    () => import('@/pages/cards/cards-page'),
    'CardsPage'
)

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
