import type { RouteObject } from 'react-router'

import { NotFoundPage } from '@bishy/dashboard'

import { t } from '@/copy'
import { HomePage } from '@/pages/home/HomePage'
import { LimitsPage } from '@/pages/limits/LimitsPage'
import { MenuPage } from '@/pages/menu/MenuPage'
import { TransfersHubPage } from '@/pages/transfers/TransfersHubPage'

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
