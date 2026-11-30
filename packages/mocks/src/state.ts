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
    contacts: EmployeeGetContactByIdViewModel[]
    employees: EmployeeRow[]
    faqs: EmployeeGetFaqByIdViewModel[]
    feedbacks: EmployeeGetFeedbackByIdViewModel[]
    feedbackTemplates: EmployeeGetFeedbackTemplateByIdViewModel[]
    notifications: CommonGetNotificationsViewModel[]
    permissions: string[]
    referenceCodes: EmployeeGetReferenceCodesViewModel[]
    refreshable: boolean
    roles: EmployeeGetRoleByIdViewModel[]
    signedIn: boolean
    smsTemplates: EmployeeGetSmsTemplateByIdViewModel[]
    vposApplies: EmployeeGetVposApplyByIdViewModel[]
}
