import {
    employeeEmployeeCreateEmployee,
    employeeEmployeeDeleteEmployee,
    employeeEmployeeGetEmployeeById,
    employeeEmployeeGetEmployees,
    employeeEmployeeUpdateEmployee,
    employeeLogGetLogById,
    employeeLogGetLogs,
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
    logs: {
        list: {
            call: employeeLogGetLogs,
            filters: {
                deviceName: 'DeviceNameQuery',
                from: 'StartDate',
                ipAddress: 'IpAddressQuery',
                logType: 'LogType',
                method: 'MethodQuery',
                operatingSystem: 'OperatingSystemQuery',
                path: 'PathQuery',
                platformType: 'PlatformType',
                requestId: 'RequestIdQuery',
                statusCode: 'StatusCodeQuery',
                to: 'EndDate',
                tokenType: 'TokenType',
                userAgent: 'UserAgentQuery',
                userId: 'UserIdQuery',
                userType: 'UserType',
            },
        },
        one: employeeLogGetLogById,
        permissions: { list: 'DisplayLog', show: 'DisplayLogDetail' },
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
