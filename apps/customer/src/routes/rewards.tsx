import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

const CashbackPage = lazyPage(
    () => import('@/pages/cashback/CashbackPage'),
    'CashbackPage'
)

export const rewardRoutes: RouteObject[] = [
    { element: <CashbackPage />, path: '/cashback' },
]
