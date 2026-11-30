import type {
    CommonGetNotificationsViewModel,
    EmployeeGetCallRequestByIdViewModel,
    EmployeeGetContactByIdViewModel,
    EmployeeGetFaqByIdViewModel,
    EmployeeGetFeedbackByIdViewModel,
    EmployeeGetFeedbackTemplateByIdViewModel,
    EmployeeGetReferenceCodesViewModel,
    EmployeeGetRoleByIdViewModel,
    EmployeeGetSmsTemplateByIdViewModel,
    EmployeeGetVposApplyByIdViewModel,
} from '@bishy/api'

import type { EmployeeRow } from './accessFixtures'

export interface MockApiState {
    accessExpired: boolean
    callRequests: EmployeeGetCallRequestByIdViewModel[]
    communication: { email: boolean; sms: boolean }
    contacts: EmployeeGetContactByIdViewModel[]
    expireDate: string
    employees: EmployeeRow[]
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
    roles: EmployeeGetRoleByIdViewModel[]
    signedIn: boolean
    smsTemplates: EmployeeGetSmsTemplateByIdViewModel[]
    vposApplies: EmployeeGetVposApplyByIdViewModel[]
}
