import type { RouteObject } from 'react-router'

import { BankAccountFormPage } from '@/pages/bankAccounts/BankAccountFormPage'
import { BankAccountsPage } from '@/pages/bankAccounts/BankAccountsPage'
import { BankCardFormPage } from '@/pages/bankCards/BankCardFormPage'
import { BankCardsPage } from '@/pages/bankCards/BankCardsPage'
import { CardActivationPage } from '@/pages/cards/CardActivationPage'
import { CardCreatePage } from '@/pages/cards/CardCreatePage'
import { CardDetailPage } from '@/pages/cards/CardDetailPage'
import { CardsPage } from '@/pages/cards/CardsPage'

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
