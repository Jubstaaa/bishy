import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const AccountList = lazyPage(
    () => import('@/pages/accounts/AccountList'),
    'AccountList'
)
const AccountShow = lazyPage(
    () => import('@/pages/accounts/AccountShow'),
    'AccountShow'
)
const DashboardPage = lazyPage(
    () => import('@/pages/DashboardPage'),
    'DashboardPage'
)
const ProfilePage = lazyPage(
    () => import('@/pages/profile/ProfilePage'),
    'ProfilePage'
)
const ReferenceCodeCreate = lazyPage(
    () => import('@/pages/reference-codes/ReferenceCodeCreate'),
    'ReferenceCodeCreate'
)
const ReferenceCodeEdit = lazyPage(
    () => import('@/pages/reference-codes/ReferenceCodeEdit'),
    'ReferenceCodeEdit'
)
const ReferenceCodeList = lazyPage(
    () => import('@/pages/reference-codes/ReferenceCodeList'),
    'ReferenceCodeList'
)
const ReferenceCodeShow = lazyPage(
    () => import('@/pages/reference-codes/ReferenceCodeShow'),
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
