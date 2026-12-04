import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const CallRequestEdit = lazyPage(
    () => import('@/pages/call-requests/CallRequestEdit'),
    'CallRequestEdit'
)
const CallRequestList = lazyPage(
    () => import('@/pages/call-requests/CallRequestList'),
    'CallRequestList'
)
const CallRequestShow = lazyPage(
    () => import('@/pages/call-requests/CallRequestShow'),
    'CallRequestShow'
)
const ContactList = lazyPage(
    () => import('@/pages/contacts/ContactList'),
    'ContactList'
)
const ContactShow = lazyPage(
    () => import('@/pages/contacts/ContactShow'),
    'ContactShow'
)
const FeedbackEdit = lazyPage(
    () => import('@/pages/feedbacks/FeedbackEdit'),
    'FeedbackEdit'
)
const FeedbackList = lazyPage(
    () => import('@/pages/feedbacks/FeedbackList'),
    'FeedbackList'
)
const FeedbackShow = lazyPage(
    () => import('@/pages/feedbacks/FeedbackShow'),
    'FeedbackShow'
)
const VposApplyList = lazyPage(
    () => import('@/pages/vpos-applies/VposApplyList'),
    'VposApplyList'
)
const VposApplyShow = lazyPage(
    () => import('@/pages/vpos-applies/VposApplyShow'),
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
        <Route path="/vpos-applies">
            <Route element={<VposApplyList />} index />
            <Route element={<VposApplyShow />} path="show/:id" />
        </Route>
    </>
)
