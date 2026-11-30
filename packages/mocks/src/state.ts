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
    contacts: EmployeeGetContactByIdViewModel[]
    faqs: EmployeeGetFaqByIdViewModel[]
    feedbacks: EmployeeGetFeedbackByIdViewModel[]
    feedbackTemplates: EmployeeGetFeedbackTemplateByIdViewModel[]
    notifications: CommonGetNotificationsViewModel[]
    permissions: string[]
    referenceCodes: EmployeeGetReferenceCodesViewModel[]
    refreshable: boolean
    signedIn: boolean
    smsTemplates: EmployeeGetSmsTemplateByIdViewModel[]
    vposApplies: EmployeeGetVposApplyByIdViewModel[]
}
