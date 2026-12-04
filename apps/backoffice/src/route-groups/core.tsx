import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const AccountList = lazyPage(
    () => import('@/pages/accounts/account-list'),
    'AccountList'
)
const AccountShow = lazyPage(
    () => import('@/pages/accounts/account-show'),
    'AccountShow'
)
const DashboardPage = lazyPage(
    () => import('@/pages/dashboard-page'),
    'DashboardPage'
)
const ProfilePage = lazyPage(
    () => import('@/pages/profile/profile-page'),
    'ProfilePage'
)
const ReferenceCodeCreate = lazyPage(
    () => import('@/pages/reference-codes/reference-code-create'),
    'ReferenceCodeCreate'
)
const ReferenceCodeEdit = lazyPage(
    () => import('@/pages/reference-codes/reference-code-edit'),
    'ReferenceCodeEdit'
)
const ReferenceCodeList = lazyPage(
    () => import('@/pages/reference-codes/reference-code-list'),
    'ReferenceCodeList'
)
const ReferenceCodeShow = lazyPage(
    () => import('@/pages/reference-codes/reference-code-show'),
    'ReferenceCodeShow'
)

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
