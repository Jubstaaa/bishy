import { brandUserGetUserProfileOptions } from '@bishy/api'
import {
    createDashboardServices,
    type DashboardServices,
} from '@bishy/dashboard'

import { resources } from '@/resources'

export type Services = DashboardServices

export function createServices(apiUrl: string): Services {
    return createDashboardServices({
        apiUrl,
        permissionsOf: () => [],
        profileQuery: () => brandUserGetUserProfileOptions(),
        resources,
        userType: 'brand',
    })
}
