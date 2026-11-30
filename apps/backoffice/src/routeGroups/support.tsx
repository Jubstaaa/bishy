import { Route } from 'react-router'

import { CallRequestEdit } from '@/pages/callRequests/CallRequestEdit'
import { CallRequestList } from '@/pages/callRequests/CallRequestList'
import { CallRequestShow } from '@/pages/callRequests/CallRequestShow'
import { ContactList } from '@/pages/contacts/ContactList'
import { ContactShow } from '@/pages/contacts/ContactShow'
import { FeedbackEdit } from '@/pages/feedbacks/FeedbackEdit'
import { FeedbackList } from '@/pages/feedbacks/FeedbackList'
import { FeedbackShow } from '@/pages/feedbacks/FeedbackShow'
import { VposApplyList } from '@/pages/vposApplies/VposApplyList'
import { VposApplyShow } from '@/pages/vposApplies/VposApplyShow'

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
