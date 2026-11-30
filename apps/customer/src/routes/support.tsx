import type { RouteObject } from 'react-router'

<<<<<<< HEAD
=======
import { lazyPage } from '@bishy/dashboard'

const FaqPage = lazyPage(() => import('@/pages/faq/FaqPage'), 'FaqPage')
const NotificationsPage = lazyPage(() => import('@/pages/notifications/NotificationsPage'), 'NotificationsPage')
const FeedbackDetailPage = lazyPage(() => import('@/pages/support/FeedbackDetailPage'), 'FeedbackDetailPage')
const FeedbackListPage = lazyPage(() => import('@/pages/support/FeedbackListPage'), 'FeedbackListPage')
const NewFeedbackPage = lazyPage(() => import('@/pages/support/NewFeedbackPage'), 'NewFeedbackPage')
const SupportPage = lazyPage(() => import('@/pages/support/SupportPage'), 'SupportPage')

const FaqPage = lazyPage(() => import('@/pages/faq/FaqPage'), 'FaqPage')
const NotificationsPage = lazyPage(
    () => import('@/pages/notifications/NotificationsPage'),
    'NotificationsPage'
)
>>>>>>> f839fce (perf(customer): split pages into lazy chunks and vendors into stable chunks)

export const supportRoutes: RouteObject[] = [
    { element: <NotificationsPage />, path: '/notifications' },
    { element: <FaqPage />, path: '/faq' },
    { element: <SupportPage />, path: '/support' },
    { element: <NewFeedbackPage />, path: '/support/feedback/new' },
    { element: <FeedbackListPage />, path: '/support/feedback' },
    { element: <FeedbackDetailPage />, path: '/support/feedback/:id' },
]
