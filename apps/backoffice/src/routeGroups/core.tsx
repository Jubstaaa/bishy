import { Route } from 'react-router'

import { AccountList } from '@/pages/accounts/AccountList'
import { AccountShow } from '@/pages/accounts/AccountShow'
import { DashboardPage } from '@/pages/DashboardPage'
import { ProfilePage } from '@/pages/profile/ProfilePage'
import { ReferenceCodeCreate } from '@/pages/referenceCodes/ReferenceCodeCreate'
import { ReferenceCodeEdit } from '@/pages/referenceCodes/ReferenceCodeEdit'
import { ReferenceCodeList } from '@/pages/referenceCodes/ReferenceCodeList'
import { ReferenceCodeShow } from '@/pages/referenceCodes/ReferenceCodeShow'

export const coreRoutes = (
    <>
        <Route element={<DashboardPage />} index />
        <Route element={<ProfilePage />} path="/profile" />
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
