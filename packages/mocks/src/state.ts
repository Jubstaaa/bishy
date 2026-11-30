import type {
    CommonGetNotificationsViewModel,
    EmployeeGetBankByIdViewModel,
    EmployeeGetBrandByIdViewModel,
    EmployeeGetCallRequestByIdViewModel,
    EmployeeGetContactByIdViewModel,
    EmployeeGetContractedBankAccountByIdViewModel,
    EmployeeGetCorporateByIdViewModel,
    EmployeeGetFaqByIdViewModel,
    EmployeeGetFeedbackByIdViewModel,
    EmployeeGetFeedbackTemplateByIdViewModel,
    EmployeeGetNotificationTemplateByIdViewModel,
    EmployeeGetNotificationTemplateConfigByIdViewModel,
    EmployeeGetReferenceCodesViewModel,
    EmployeeGetRoleByIdViewModel,
    EmployeeGetSmsTemplateByIdViewModel,
    EmployeeGetTemplateParameterByIdViewModel,
    EmployeeGetVposApplyByIdViewModel,
} from '@bishy/api'

import type { EmployeeRow } from './accessFixtures'
import type { TransactionRow } from './ledgerFixtures'
import type { BankBinRow } from './masterFixtures'

export interface MockApiState {
    accessExpired: boolean
    bankBins: BankBinRow[]
    banks: EmployeeGetBankByIdViewModel[]
    brands: EmployeeGetBrandByIdViewModel[]
    callRequests: EmployeeGetCallRequestByIdViewModel[]
    communication: { email: boolean; sms: boolean }
    contacts: EmployeeGetContactByIdViewModel[]
    contractedBankAccounts: EmployeeGetContractedBankAccountByIdViewModel[]
    corporates: EmployeeGetCorporateByIdViewModel[]
    employees: EmployeeRow[]
    expireDate: string
    faqs: EmployeeGetFaqByIdViewModel[]
    feedbacks: EmployeeGetFeedbackByIdViewModel[]
    feedbackTemplates: EmployeeGetFeedbackTemplateByIdViewModel[]
    notifications: CommonGetNotificationsViewModel[]
    notificationTemplateConfigs: EmployeeGetNotificationTemplateConfigByIdViewModel[]
    notificationTemplates: EmployeeGetNotificationTemplateByIdViewModel[]
    passwordRequired: boolean
    permissions: string[]
    referenceCodes: EmployeeGetReferenceCodesViewModel[]
    refreshable: boolean
    refreshCalls: (string | undefined)[]
    refreshStatus: number | undefined
    roles: EmployeeGetRoleByIdViewModel[]
    signedIn: boolean
    smsTemplates: EmployeeGetSmsTemplateByIdViewModel[]
    templateParameters: EmployeeGetTemplateParameterByIdViewModel[]
    transactions: TransactionRow[]
    vposApplies: EmployeeGetVposApplyByIdViewModel[]
}
