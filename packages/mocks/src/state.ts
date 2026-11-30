import type {
    CommonGetNotificationsViewModel,
    EmployeeGetReferenceCodesViewModel,
} from '@bishy/api'

export interface MockApiState {
    accessExpired: boolean
    notifications: CommonGetNotificationsViewModel[]
    permissions: string[]
    referenceCodes: EmployeeGetReferenceCodesViewModel[]
    refreshable: boolean
    signedIn: boolean
}
