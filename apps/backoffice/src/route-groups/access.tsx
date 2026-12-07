import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const EmployeeForm = lazyPage(
    () => import('@/pages/employees/employee-form'),
    'EmployeeForm'
)
const EmployeeList = lazyPage(
    () => import('@/pages/employees/employee-list'),
    'EmployeeList'
)
const EmployeeShow = lazyPage(
    () => import('@/pages/employees/employee-show'),
    'EmployeeShow'
)
const LogList = lazyPage(() => import('@/pages/logs/log-list'), 'LogList')
const LogShow = lazyPage(() => import('@/pages/logs/log-show'), 'LogShow')
const RoleForm = lazyPage(() => import('@/pages/roles/role-form'), 'RoleForm')
const RoleList = lazyPage(() => import('@/pages/roles/role-list'), 'RoleList')
const RoleShow = lazyPage(() => import('@/pages/roles/role-show'), 'RoleShow')

export const accessRoutes = (
    <>
        <Route path="/employees">
            <Route element={<EmployeeList />} index />
            <Route element={<EmployeeForm mode="create" />} path="create" />
            <Route element={<EmployeeShow />} path="show/:id" />
            <Route element={<EmployeeForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/logs">
            <Route element={<LogList />} index />
            <Route element={<LogShow />} path="show/:id" />
        </Route>
        <Route path="/roles">
            <Route element={<RoleList />} index />
            <Route element={<RoleForm mode="create" />} path="create" />
            <Route element={<RoleShow />} path="show/:id" />
            <Route element={<RoleForm mode="edit" />} path="edit/:id" />
        </Route>
    </>
)
