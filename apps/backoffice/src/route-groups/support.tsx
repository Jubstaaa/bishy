import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const NotificationRequestList = lazyPage(
    () => import('@/pages/notification-requests/notification-request-list'),
    'NotificationRequestList'
)
const CallRequestEdit = lazyPage(
    () => import('@/pages/call-requests/call-request-edit'),
    'CallRequestEdit'
)
const CallRequestList = lazyPage(
    () => import('@/pages/call-requests/call-request-list'),
    'CallRequestList'
)
const CallRequestShow = lazyPage(
    () => import('@/pages/call-requests/call-request-show'),
    'CallRequestShow'
)
const ContactList = lazyPage(
    () => import('@/pages/contacts/contact-list'),
    'ContactList'
)
const ContactShow = lazyPage(
    () => import('@/pages/contacts/contact-show'),
    'ContactShow'
)
const FeedbackEdit = lazyPage(
    () => import('@/pages/feedbacks/feedback-edit'),
    'FeedbackEdit'
)
const FeedbackList = lazyPage(
    () => import('@/pages/feedbacks/feedback-list'),
    'FeedbackList'
)
const FeedbackShow = lazyPage(
    () => import('@/pages/feedbacks/feedback-show'),
    'FeedbackShow'
)
const VposApplyList = lazyPage(
    () => import('@/pages/vpos-applies/vpos-apply-list'),
    'VposApplyList'
)
const VposApplyShow = lazyPage(
    () => import('@/pages/vpos-applies/vpos-apply-show'),
    'VposApplyShow'
)

export const supportRoutes = (
    <>
        <Route path="/feedbacks">
            <Route element={<FeedbackList />} index />
            <Route element={<FeedbackShow />} path="show/:id" />
            <Route element={<FeedbackEdit />} path="edit/:id" />
        </Route>
        <Route path="/call-requests">
            <Route element={<CallRequestList />} index />
            <Route element={<CallRequestShow />} path="show/:id" />
            <Route element={<CallRequestEdit />} path="edit/:id" />
        </Route>
        <Route path="/contacts">
            <Route element={<ContactList />} index />
            <Route element={<ContactShow />} path="show/:id" />
        </Route>
        <Route path="/notification-requests">
            <Route element={<NotificationRequestList />} index />
        </Route>
        <Route path="/vpos-applies">
            <Route element={<VposApplyList />} index />
            <Route element={<VposApplyShow />} path="show/:id" />
        </Route>
    </>
)
