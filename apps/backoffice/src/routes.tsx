import { Route } from 'react-router'

import { AccountList } from '@/pages/accounts/AccountList'
import { AccountShow } from '@/pages/accounts/AccountShow'
import { CustomerEdit } from '@/pages/customers/CustomerEdit'
import { CustomerList } from '@/pages/customers/CustomerList'
import { CustomerShow } from '@/pages/customers/CustomerShow'
import { DashboardPage } from '@/pages/DashboardPage'
import { ReferenceCodeCreate } from '@/pages/referenceCodes/ReferenceCodeCreate'
import { ReferenceCodeEdit } from '@/pages/referenceCodes/ReferenceCodeEdit'
import { ReferenceCodeList } from '@/pages/referenceCodes/ReferenceCodeList'
import { ReferenceCodeShow } from '@/pages/referenceCodes/ReferenceCodeShow'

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
    </>
)
