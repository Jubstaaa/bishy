import {
    employeeEmployeeCreateEmployee,
    employeeEmployeeDeleteEmployee,
    employeeEmployeeGetEmployeeById,
    employeeEmployeeGetEmployees,
    employeeEmployeeUpdateEmployee,
    employeeRoleCreateRole,
    employeeRoleDeleteRole,
    employeeRoleGetRoleById,
    employeeRoleGetRoles,
    employeeRoleUpdateRole,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resource-groups/created-first'

export const accessResources = defineResources({
    employees: {
        create: employeeEmployeeCreateEmployee,
        list: {
            call: employeeEmployeeGetEmployees,
            filters: {
                name: 'FullNameQuery',
                role: 'RoleNameQuery',
                status: 'Status',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeEmployeeGetEmployeeById,
        permissions: {
            create: 'CreateEmployee',
            delete: 'DeleteEmployee',
            edit: 'UpdateEmployee',
            list: 'DisplayEmployee',
            show: 'DisplayEmployeeDetail',
        },
        remove: employeeEmployeeDeleteEmployee,
        update: employeeEmployeeUpdateEmployee,
    },
    roles: {
        create: employeeRoleCreateRole,
        list: {
            call: employeeRoleGetRoles,
            filters: {
                name: 'NameQuery',
                status: 'Status',
                userType: 'UserType',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeRoleGetRoleById,
        permissions: {
            create: 'CreateRole',
            delete: 'DeleteRole',
            edit: 'UpdateRole',
            list: 'DisplayRole',
            show: 'DisplayRoleDetail',
        },
        remove: employeeRoleDeleteRole,
        update: employeeRoleUpdateRole,
    },
})
