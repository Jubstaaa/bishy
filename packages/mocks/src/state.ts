import type {
    CommonGetNotificationsViewModel,
    EmployeeGetBankByIdViewModel,
    EmployeeGetBrandByIdViewModel,
    EmployeeGetCallRequestByIdViewModel,
    EmployeeGetCardTypeByIdViewModel,
    EmployeeGetContactByIdViewModel,
    EmployeeGetContractedBankAccountByIdViewModel,
    EmployeeGetCorporateByIdViewModel,
    EmployeeGetCurrencyByIdViewModel,
    EmployeeGetFaqByIdViewModel,
    EmployeeGetFeedbackByIdViewModel,
    EmployeeGetFeedbackTemplateByIdViewModel,
    EmployeeGetFortuneWheelsViewModel,
    EmployeeGetNotificationTemplateByIdViewModel,
    EmployeeGetNotificationTemplateConfigByIdViewModel,
    EmployeeGetOrganizationByIdViewModel,
    EmployeeGetOrganizationCategoryByIdViewModel,
    EmployeeGetReferenceCodesViewModel,
    EmployeeGetRoleByIdViewModel,
    EmployeeGetSmsTemplateByIdViewModel,
    EmployeeGetSplashByIdViewModel,
    EmployeeGetStoryByIdViewModel,
    EmployeeGetStoryCategoryByIdViewModel,
    EmployeeGetTemplateParameterByIdViewModel,
    EmployeeGetUserFortuneWheelsViewModel,
    EmployeeGetVposApplyByIdViewModel,
} from '@bishy/api'

import type { EmployeeRow } from './accessFixtures'
import type { ChangelogStoryRow } from './appContentFixtures'
import type { TransactionRow } from './ledgerFixtures'
import type { BankBinRow } from './masterFixtures'

export interface MockApiState {
    accessExpired: boolean
    bankBins: BankBinRow[]
    banks: EmployeeGetBankByIdViewModel[]
    brands: EmployeeGetBrandByIdViewModel[]
    callRequests: EmployeeGetCallRequestByIdViewModel[]
    cardTypes: EmployeeGetCardTypeByIdViewModel[]
    changelogStories: ChangelogStoryRow[]
    communication: { email: boolean; sms: boolean }
    contacts: EmployeeGetContactByIdViewModel[]
    contractedBankAccounts: EmployeeGetContractedBankAccountByIdViewModel[]
    corporates: EmployeeGetCorporateByIdViewModel[]
    currencies: EmployeeGetCurrencyByIdViewModel[]
    employees: EmployeeRow[]
    expireDate: string
    faqs: EmployeeGetFaqByIdViewModel[]
    feedbacks: EmployeeGetFeedbackByIdViewModel[]
    feedbackTemplates: EmployeeGetFeedbackTemplateByIdViewModel[]
    fortuneWheels: EmployeeGetFortuneWheelsViewModel[]
    notifications: CommonGetNotificationsViewModel[]
    notificationTemplateConfigs: EmployeeGetNotificationTemplateConfigByIdViewModel[]
    notificationTemplates: EmployeeGetNotificationTemplateByIdViewModel[]
    organizationCategories: EmployeeGetOrganizationCategoryByIdViewModel[]
    organizations: EmployeeGetOrganizationByIdViewModel[]
    passwordRequired: boolean
    permissions: string[]
    referenceCodes: EmployeeGetReferenceCodesViewModel[]
    refreshable: boolean
    refreshCalls: (string | undefined)[]
    refreshStatus: number | undefined
    roles: EmployeeGetRoleByIdViewModel[]
    signedIn: boolean
    smsTemplates: EmployeeGetSmsTemplateByIdViewModel[]
    splashes: EmployeeGetSplashByIdViewModel[]
    stories: EmployeeGetStoryByIdViewModel[]
    storyCategories: EmployeeGetStoryCategoryByIdViewModel[]
    templateParameters: EmployeeGetTemplateParameterByIdViewModel[]
    transactions: TransactionRow[]
    userFortuneWheels: EmployeeGetUserFortuneWheelsViewModel[]
    vposApplies: EmployeeGetVposApplyByIdViewModel[]
}
