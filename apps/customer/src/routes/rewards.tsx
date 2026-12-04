import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

const CashbackDetailPage = lazyPage(
    () => import('@/pages/cashback/cashback-detail-page'),
    'CashbackDetailPage'
)
const CashbackPage = lazyPage(
    () => import('@/pages/cashback/cashback-page'),
    'CashbackPage'
)
const MarketPage = lazyPage(
    () => import('@/pages/market/market-page'),
    'MarketPage'
)
const ProductPage = lazyPage(
    () => import('@/pages/market/product-page'),
    'ProductPage'
)
const PurchaseHistoryPage = lazyPage(
    () => import('@/pages/market/purchase-history-page'),
    'PurchaseHistoryPage'
)
const WheelPage = lazyPage(
    () => import('@/pages/wheel/wheel-page'),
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
