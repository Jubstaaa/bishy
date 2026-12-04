import type { RouteObject } from 'react-router'

import { lazyPage } from '@bishy/dashboard'

const FaqPage = lazyPage(() => import('@/pages/faq/faq-page'), 'FaqPage')
const NotificationsPage = lazyPage(
    () => import('@/pages/notifications/notifications-page'),
    'NotificationsPage'
)
const FeedbackDetailPage = lazyPage(
    () => import('@/pages/support/feedback-detail-page'),
    'FeedbackDetailPage'
)
const FeedbackListPage = lazyPage(
    () => import('@/pages/support/feedback-list-page'),
    'FeedbackListPage'
)
const NewFeedbackPage = lazyPage(
    () => import('@/pages/support/new-feedback-page'),
    'NewFeedbackPage'
)
const SupportPage = lazyPage(
    () => import('@/pages/support/support-page'),
    'SupportPage'
)

export const supportRoutes: RouteObject[] = [
    { element: <NotificationsPage />, path: '/notifications' },
    { element: <FaqPage />, path: '/faq' },
    { element: <SupportPage />, path: '/support' },
    { element: <NewFeedbackPage />, path: '/support/feedback/new' },
    { element: <FeedbackListPage />, path: '/support/feedback' },
    { element: <FeedbackDetailPage />, path: '/support/feedback/:id' },
]
