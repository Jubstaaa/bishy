import { Route } from 'react-router'

import { EmployeeForm } from '@/pages/employees/EmployeeForm'
import { EmployeeList } from '@/pages/employees/EmployeeList'
import { EmployeeShow } from '@/pages/employees/EmployeeShow'
import { RoleForm } from '@/pages/roles/RoleForm'
import { RoleList } from '@/pages/roles/RoleList'
import { RoleShow } from '@/pages/roles/RoleShow'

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
