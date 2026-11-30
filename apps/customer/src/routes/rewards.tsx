import type { RouteObject } from 'react-router'

import { CashbackPage } from '@/pages/cashback/CashbackPage'

export const rewardRoutes: RouteObject[] = [
    { element: <CashbackPage />, path: '/cashback' },
]
