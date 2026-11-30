import type { RouteObject } from 'react-router'

import { FaqPage } from '@/pages/faq/FaqPage'
import { NotificationsPage } from '@/pages/notifications/NotificationsPage'

export const supportRoutes: RouteObject[] = [
    { element: <NotificationsPage />, path: '/notifications' },
    { element: <FaqPage />, path: '/faq' },
]
