import { employeeUserGetUserProfileOptions } from '@bishy/api/shell'
import {
    createDashboardServices,
    type DashboardServices,
} from '@bishy/dashboard'

export type Services = DashboardServices

export function createServices(apiUrl: string): Services {
    return createDashboardServices({
        apiUrl,
        loadResources: () => import('@/resources').then(m => m.resources),
        permissionsOf: ({ permissions }) => permissions,
        profileQuery: () => employeeUserGetUserProfileOptions(),
        userType: 'employee',
    })
}
