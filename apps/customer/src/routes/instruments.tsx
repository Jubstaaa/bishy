import type { RouteObject } from 'react-router'

import { CardDetailPage } from '@/pages/cards/CardDetailPage'
import { CardsPage } from '@/pages/cards/CardsPage'

export const instrumentRoutes: RouteObject[] = [
    { element: <CardsPage />, path: '/cards' },
    { element: <CardDetailPage />, path: '/cards/:id' },
]
