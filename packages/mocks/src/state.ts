import type {
    CommonGetNotificationsViewModel,
    CustomerGetBankAccountByIdForCustomerViewModel,
    CustomerGetBankCardByIdForCustomerViewModel,
    CustomerGetCardByIdForCustomerViewModel,
    CustomerGetCardTypesForCustomerViewModel,
    EmployeeGetBankByIdViewModel,
    EmployeeGetBrandByIdViewModel,
    EmployeeGetCallRequestByIdViewModel,
    EmployeeGetCardTypeByIdViewModel,
    EmployeeGetCashbackByIdViewModel,
    EmployeeGetContactByIdViewModel,
    EmployeeGetContractedBankAccountByIdViewModel,
    EmployeeGetCorporateByIdViewModel,
    EmployeeGetCurrencyByIdViewModel,
    EmployeeGetFaqByIdViewModel,
    EmployeeGetFeedbackByIdForCustomerViewModel,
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
    EmployeeGetVposApplyByIdViewModel,
} from '@bishy/api'

import type { EmployeeRow } from './access-fixtures'
import type { TransactionRow } from './ledger-fixtures'
import type { BankBinRow } from './master-fixtures'
import type {
    ProductRow,
    ProductStockRow,
    PurchaseHistoryRow,
} from './product-fixtures'
import type { ChangelogStoryRow } from './story-fixtures'

export interface MockApiState {
    accessExpired: boolean
    bankBins: BankBinRow[]
    banks: EmployeeGetBankByIdViewModel[]
    brands: EmployeeGetBrandByIdViewModel[]
    callRequested: boolean
    callRequests: EmployeeGetCallRequestByIdViewModel[]
    cardTypes: EmployeeGetCardTypeByIdViewModel[]
    cashbacks: EmployeeGetCashbackByIdViewModel[]
    changelogStories: ChangelogStoryRow[]
    communication: { email: boolean; sms: boolean }
    contacts: EmployeeGetContactByIdViewModel[]
    contractedBankAccounts: EmployeeGetContractedBankAccountByIdViewModel[]
    corporates: EmployeeGetCorporateByIdViewModel[]
    currencies: EmployeeGetCurrencyByIdViewModel[]
    customerBankAccounts: CustomerGetBankAccountByIdForCustomerViewModel[]
    customerBankCards: CustomerGetBankCardByIdForCustomerViewModel[]
    customerCards: CustomerGetCardByIdForCustomerViewModel[]
    customerCardTypes: CustomerGetCardTypesForCustomerViewModel[]
    customerFeedbacks: EmployeeGetFeedbackByIdForCustomerViewModel[]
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
    products: ProductRow[]
    productStocks: ProductStockRow[]
    purchaseHistories: PurchaseHistoryRow[]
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
    vposApplies: EmployeeGetVposApplyByIdViewModel[]
}
