import type {
    CommonGetNotificationsViewModel,
    EmployeeGetCallRequestByIdViewModel,
    EmployeeGetContactByIdViewModel,
    EmployeeGetFeedbackByIdViewModel,
    EmployeeGetReferenceCodesViewModel,
    EmployeeGetVposApplyByIdViewModel,
} from '@bishy/api'

export interface MockApiState {
    accessExpired: boolean
    callRequests: EmployeeGetCallRequestByIdViewModel[]
    contacts: EmployeeGetContactByIdViewModel[]
    feedbacks: EmployeeGetFeedbackByIdViewModel[]
    notifications: CommonGetNotificationsViewModel[]
    permissions: string[]
    referenceCodes: EmployeeGetReferenceCodesViewModel[]
    refreshable: boolean
    signedIn: boolean
    vposApplies: EmployeeGetVposApplyByIdViewModel[]
}
