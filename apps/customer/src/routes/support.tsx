import type { RouteObject } from 'react-router'

import { FaqPage } from '@/pages/faq/FaqPage'
import { NotificationsPage } from '@/pages/notifications/NotificationsPage'
import { FeedbackDetailPage } from '@/pages/support/FeedbackDetailPage'
import { FeedbackListPage } from '@/pages/support/FeedbackListPage'
import { NewFeedbackPage } from '@/pages/support/NewFeedbackPage'
import { SupportPage } from '@/pages/support/SupportPage'

export const supportRoutes: RouteObject[] = [
    { element: <NotificationsPage />, path: '/notifications' },
    { element: <FaqPage />, path: '/faq' },
    { element: <SupportPage />, path: '/support' },
    { element: <NewFeedbackPage />, path: '/support/feedback/new' },
    { element: <FeedbackListPage />, path: '/support/feedback' },
    { element: <FeedbackDetailPage />, path: '/support/feedback/:id' },
]
