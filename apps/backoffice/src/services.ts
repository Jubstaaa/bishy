import { employeeUserGetUserProfileOptions } from '@bishy/api'
import {
    createDashboardServices,
    type DashboardServices,
} from '@bishy/dashboard'

import { resources } from '@/resources'

export type Services = DashboardServices

export function createServices(apiUrl: string): Services {
    return createDashboardServices({
        apiUrl,
        permissionsOf: ({ permissions }) => permissions,
        profileQuery: () => employeeUserGetUserProfileOptions(),
        resources,
        userType: 'employee',
    })
}
