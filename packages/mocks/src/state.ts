import type {
    CommonGetNotificationsViewModel,
    EmployeeGetCallRequestByIdViewModel,
    EmployeeGetContactByIdViewModel,
    EmployeeGetFaqByIdViewModel,
    EmployeeGetFeedbackByIdViewModel,
    EmployeeGetFeedbackTemplateByIdViewModel,
    EmployeeGetReferenceCodesViewModel,
    EmployeeGetSmsTemplateByIdViewModel,
    EmployeeGetVposApplyByIdViewModel,
} from '@bishy/api'

export interface MockApiState {
    accessExpired: boolean
    callRequests: EmployeeGetCallRequestByIdViewModel[]
    communication: { email: boolean; sms: boolean }
    contacts: EmployeeGetContactByIdViewModel[]
    expireDate: string
    faqs: EmployeeGetFaqByIdViewModel[]
    feedbacks: EmployeeGetFeedbackByIdViewModel[]
    feedbackTemplates: EmployeeGetFeedbackTemplateByIdViewModel[]
    notifications: CommonGetNotificationsViewModel[]
    passwordRequired: boolean
    permissions: string[]
    referenceCodes: EmployeeGetReferenceCodesViewModel[]
    refreshable: boolean
    refreshCalls: (string | undefined)[]
    refreshStatus: number | undefined
    signedIn: boolean
    smsTemplates: EmployeeGetSmsTemplateByIdViewModel[]
    vposApplies: EmployeeGetVposApplyByIdViewModel[]
}
