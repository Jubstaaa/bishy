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
    communication: { email: boolean; sms: boolean }
    contacts: EmployeeGetContactByIdViewModel[]
    expireDate: string
    feedbacks: EmployeeGetFeedbackByIdViewModel[]
    notifications: CommonGetNotificationsViewModel[]
    passwordRequired: boolean
    permissions: string[]
    referenceCodes: EmployeeGetReferenceCodesViewModel[]
    refreshable: boolean
    refreshCalls: (string | undefined)[]
    refreshStatus: number | undefined
    signedIn: boolean
    vposApplies: EmployeeGetVposApplyByIdViewModel[]
}
