import type { RouteObject } from 'react-router'

import { lazyPage, NotFoundPage } from '@bishy/dashboard'

import { t } from '@/copy'

const HomePage = lazyPage(() => import('@/pages/home/home-page'), 'HomePage')
const LimitsPage = lazyPage(
    () => import('@/pages/limits/limits-page'),
    'LimitsPage'
)
const MenuPage = lazyPage(() => import('@/pages/menu/menu-page'), 'MenuPage')
const TransfersHubPage = lazyPage(
    () => import('@/pages/transfers/transfers-hub-page'),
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
