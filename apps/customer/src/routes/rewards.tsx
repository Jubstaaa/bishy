import type { RouteObject } from 'react-router'

import { CashbackDetailPage } from '@/pages/cashback/CashbackDetailPage'
import { CashbackPage } from '@/pages/cashback/CashbackPage'
import { MarketPage } from '@/pages/market/MarketPage'
import { ProductPage } from '@/pages/market/ProductPage'
import { PurchaseHistoryPage } from '@/pages/market/PurchaseHistoryPage'
import { WheelPage } from '@/pages/wheel/WheelPage'

export const rewardRoutes: RouteObject[] = [
    { element: <CashbackPage />, path: '/cashback' },
    { element: <CashbackDetailPage />, path: '/cashback/:id' },
    { element: <WheelPage />, path: '/wheel' },
    { element: <MarketPage />, path: '/market' },
    { element: <PurchaseHistoryPage />, path: '/market/history' },
    { element: <ProductPage />, path: '/market/:id' },
]
