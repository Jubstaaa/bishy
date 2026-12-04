import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const EmployeeForm = lazyPage(
    () => import('@/pages/employees/EmployeeForm'),
    'EmployeeForm'
)
const EmployeeList = lazyPage(
    () => import('@/pages/employees/EmployeeList'),
    'EmployeeList'
)
const EmployeeShow = lazyPage(
    () => import('@/pages/employees/EmployeeShow'),
    'EmployeeShow'
)
const RoleForm = lazyPage(() => import('@/pages/roles/RoleForm'), 'RoleForm')
const RoleList = lazyPage(() => import('@/pages/roles/RoleList'), 'RoleList')
const RoleShow = lazyPage(() => import('@/pages/roles/RoleShow'), 'RoleShow')

export const accessRoutes = (
    <>
        <Route path="/employees">
            <Route element={<EmployeeList />} index />
            <Route element={<EmployeeForm mode="create" />} path="create" />
            <Route element={<EmployeeShow />} path="show/:id" />
            <Route element={<EmployeeForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/roles">
            <Route element={<RoleList />} index />
            <Route element={<RoleForm mode="create" />} path="create" />
            <Route element={<RoleShow />} path="show/:id" />
            <Route element={<RoleForm mode="edit" />} path="edit/:id" />
        </Route>
    </>
)
