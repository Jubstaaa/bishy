import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

const CashbackDetailPage = lazyPage(
    () => import('@/pages/cashback/CashbackDetailPage'),
    'CashbackDetailPage'
)
const CashbackPage = lazyPage(
    () => import('@/pages/cashback/CashbackPage'),
    'CashbackPage'
)
const MarketPage = lazyPage(
    () => import('@/pages/market/MarketPage'),
    'MarketPage'
)
const ProductPage = lazyPage(
    () => import('@/pages/market/ProductPage'),
    'ProductPage'
)
const PurchaseHistoryPage = lazyPage(
    () => import('@/pages/market/PurchaseHistoryPage'),
    'PurchaseHistoryPage'
)
const WheelPage = lazyPage(
    () => import('@/pages/wheel/WheelPage'),
    'WheelPage'
)

export const rewardRoutes: RouteObject[] = [
    { element: <CashbackPage />, path: '/cashback' },
    { element: <CashbackDetailPage />, path: '/cashback/:id' },
    { element: <WheelPage />, path: '/wheel' },
    { element: <MarketPage />, path: '/market' },
    { element: <PurchaseHistoryPage />, path: '/market/history' },
    { element: <ProductPage />, path: '/market/:id' },
]
