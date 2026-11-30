import { Route } from 'react-router'

import { AccountList } from '@/pages/accounts/AccountList'
import { AccountShow } from '@/pages/accounts/AccountShow'
import { CallRequestEdit } from '@/pages/callRequests/CallRequestEdit'
import { CallRequestList } from '@/pages/callRequests/CallRequestList'
import { CallRequestShow } from '@/pages/callRequests/CallRequestShow'
import { ContactList } from '@/pages/contacts/ContactList'
import { ContactShow } from '@/pages/contacts/ContactShow'
import { CustomerEdit } from '@/pages/customers/CustomerEdit'
import { CustomerList } from '@/pages/customers/CustomerList'
import { CustomerShow } from '@/pages/customers/CustomerShow'
import { DashboardPage } from '@/pages/DashboardPage'
import { FeedbackEdit } from '@/pages/feedbacks/FeedbackEdit'
import { FeedbackList } from '@/pages/feedbacks/FeedbackList'
import { FeedbackShow } from '@/pages/feedbacks/FeedbackShow'
import { ReferenceCodeCreate } from '@/pages/referenceCodes/ReferenceCodeCreate'
import { ReferenceCodeEdit } from '@/pages/referenceCodes/ReferenceCodeEdit'
import { ReferenceCodeList } from '@/pages/referenceCodes/ReferenceCodeList'
import { ReferenceCodeShow } from '@/pages/referenceCodes/ReferenceCodeShow'
import { VposApplyList } from '@/pages/vposApplies/VposApplyList'
import { VposApplyShow } from '@/pages/vposApplies/VposApplyShow'

export const resourceRoutes = (
    <>
        <Route element={<DashboardPage />} index />
        <Route path="/customers">
            <Route element={<CustomerList />} index />
            <Route element={<CustomerShow />} path="show/:id" />
            <Route element={<CustomerEdit />} path="edit/:id" />
        </Route>
        <Route path="/accounts">
            <Route element={<AccountList />} index />
            <Route element={<AccountShow />} path="show/:id" />
        </Route>
        <Route path="/reference-codes">
            <Route element={<ReferenceCodeList />} index />
            <Route element={<ReferenceCodeCreate />} path="create" />
            <Route element={<ReferenceCodeShow />} path="show/:id" />
            <Route element={<ReferenceCodeEdit />} path="edit/:id" />
        </Route>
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
