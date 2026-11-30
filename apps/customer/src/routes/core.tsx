import type { RouteObject } from 'react-router'

import { lazyPage, NotFoundPage } from '@bishy/dashboard'

import { t } from '@/copy'

const HomePage = lazyPage(() => import('@/pages/home/HomePage'), 'HomePage')
const LimitsPage = lazyPage(
    () => import('@/pages/limits/LimitsPage'),
    'LimitsPage'
)
const MenuPage = lazyPage(() => import('@/pages/menu/MenuPage'), 'MenuPage')
const TransfersHubPage = lazyPage(
    () => import('@/pages/transfers/TransfersHubPage'),
    'TransfersHubPage'
)

export const coreRoutes: RouteObject[] = [
    { element: <HomePage />, index: true },
    { element: <MenuPage />, path: '/menu' },
    { element: <TransfersHubPage />, path: '/transfers' },
    { element: <LimitsPage />, path: '/limits' },
    {
        element: <NotFoundPage homeLabel={t('customer.nav.home')} />,
        path: '*',
    },
]
