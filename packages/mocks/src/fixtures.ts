import type {
    EmployeeGetAccountsViewModel,
    EmployeeGetCurrenciesViewModel,
    EmployeeGetCustomerByIdViewModel,
    EmployeeGetCustomersViewModel,
    EmployeeGetDashboardInfoViewModel,
    EmployeeGetEmployeeUserByTokenViewModel,
    EmployeeGetReferenceCodesViewModel,
} from '@bishy/api'

import { APP_CONTENT_PERMISSIONS } from './appContentPermissions'

export const OTP_CODE = '123456'
export const WRONG_PASSWORD = 'wrong'
export const WRONG_PIN = '000000'

const EMPTY_IMAGE = {}
export const TRY_CURRENCY = {
    code: 'TRY',
    id: '6c0b7f3e-0000-4000-8000-000000000001',
    isSymbolOnRight: false,
    pattern: '#,##0.00',
    symbol: '₺',
    title: 'Türk Lirası',
    type: 0,
} as const

export const employeeProfile: EmployeeGetEmployeeUserByTokenViewModel = {
    createDate: '2026-01-05T09:00:00Z',
    dialCode: '+90',
    email: 'ayse.demir@bishy.example',
    id: 'e1000000-0000-4000-8000-000000000001',
    imageUrl: EMPTY_IMAGE,
    name: 'Ayşe',
    permissions: [
        ...APP_CONTENT_PERMISSIONS,
        'DisplayDashboardReports',
        'DisplayCustomer',
        'DisplayCustomerDetail',
        'UpdateCustomer',
        'DisplayAccount',
        'DisplayAccountDetail',
        'DisplayReferenceCode',
        'DisplayReferenceCodeDetail',
        'CreateReferenceCode',
        'UpdateReferenceCode',
        'DeleteReferenceCode',
        'DisplayFeedback',
        'DisplayFeedbackDetail',
        'UpdateFeedback',
        'DeleteFeedback',
        'DisplayCallRequest',
        'DisplayCallRequestDetail',
        'UpdateCallRequest',
        'DisplayVposApply',
        'DisplayVposApplyDetail',
        'DisplayContact',
        'DisplayContactDetail',
        'DisplayOrganizationCategory',
        'DisplayOrganizationCategoryDetail',
        'CreateOrganizationCategory',
        'UpdateOrganizationCategory',
        'DeleteOrganizationCategory',
        'DisplayOrganization',
        'DisplayOrganizationDetail',
        'CreateOrganization',
        'UpdateOrganization',
        'DeleteOrganization',
        'DisplayCardType',
        'DisplayCardTypeDetail',
        'CreateCardType',
        'UpdateCardType',
        'DeleteCardType',
        'DisplayTransaction',
        'DisplayTransactionDetail',
        'DisplayBank',
        'DisplayBankDetail',
        'CreateBank',
        'UpdateBank',
        'DeleteBank',
        'DisplayBankBin',
        'DisplayBankBinDetail',
        'CreateBankBin',
        'UpdateBankBin',
        'DeleteBankBin',
        'DisplayContractedBankAccount',
        'DisplayContractedBankAccountDetail',
        'CreateContractedBankAccount',
        'UpdateContractedBankAccount',
        'DeleteContractedBankAccount',
        'DisplayBrand',
        'DisplayBrandDetail',
        'CreateBrand',
        'UpdateBrand',
        'DeleteBrand',
        'DisplayCorporate',
        'DisplayCorporateDetail',
        'CreateCorporate',
        'UpdateCorporate',
        'DeleteCorporate',
        'DisplayTemplateParameter',
        'DisplayTemplateParameterDetail',
        'CreateTemplateParameter',
        'UpdateTemplateParameter',
        'DeleteTemplateParameter',
        'DisplayNotificationTemplateConfig',
        'DisplayNotificationTemplateConfigDetail',
        'CreateNotificationTemplateConfig',
        'UpdateNotificationTemplateConfig',
        'DeleteNotificationTemplateConfig',
        'DisplayNotificationTemplate',
        'DisplayNotificationTemplateDetail',
        'CreateNotificationTemplate',
        'UpdateNotificationTemplate',
        'DeleteNotificationTemplate',
        'DisplayRole',
        'DisplayRoleDetail',
        'CreateRole',
        'UpdateRole',
        'DeleteRole',
        'DisplayEmployee',
        'DisplayEmployeeDetail',
        'CreateEmployee',
        'UpdateEmployee',
        'DeleteEmployee',
        'DisplayFaq',
        'DisplayFaqDetail',
        'CreateFaq',
        'UpdateFaq',
        'DeleteFaq',
        'DisplaySmsTemplate',
        'DisplaySmsTemplateDetail',
        'CreateSmsTemplate',
        'UpdateSmsTemplate',
        'DeleteSmsTemplate',
        'DisplayFeedbackTemplate',
        'DisplayFeedbackTemplateDetail',
        'CreateFeedbackTemplate',
        'UpdateFeedbackTemplate',
        'DeleteFeedbackTemplate',
    ],
    phone: '5550000001',
    status: 0,
    surname: 'Demir',
}

const NAMES = [
    ['Mehmet', 'Yılmaz'],
    ['Zeynep', 'Kaya'],
    ['Can', 'Aydın'],
    ['Elif', 'Çelik'],
    ['Burak', 'Şahin'],
    ['Selin', 'Arslan'],
    ['Emre', 'Koç'],
    ['Deniz', 'Öztürk'],
] as const

function isoDay(index: number): string {
    return new Date(Date.UTC(2026, 5, 1 + index, 10)).toISOString()
}

function uuid(prefix: string, index: number): string {
    return `${prefix}0000000-0000-4000-8000-${String(index).padStart(12, '0')}`
}

export const customers: EmployeeGetCustomersViewModel[] = Array.from(
    { length: 45 },
    (_, index) => {
        const [name, surname] = NAMES[index % NAMES.length] ?? NAMES[0]
        return {
            accountCode: String(1000000000 + index),
            createDate: isoDay(index),
            email: `musteri${String(index)}@bishy.example`,
            id: uuid('c', index),
            identityNumber: String(10000000000 + index),
            imageUrl: EMPTY_IMAGE,
            name,
            phone: `55500000${String(index).padStart(2, '0')}`,
            status: index % 9 === 8 ? 1 : 0,
            surname,
            userId: uuid('d', index),
        }
    }
)

export function customerDetail(
    customer: EmployeeGetCustomersViewModel
): EmployeeGetCustomerByIdViewModel {
    return {
        accountCode: customer.accountCode,
        address: 'Atatürk Cd. No 1',
        birthday: '1990-04-12T00:00:00Z',
        blockStatus: 0,
        city: 'İstanbul',
        country: 'Türkiye',
        createDate: customer.createDate,
        dialCode: '+90',
        district: 'Kadıköy',
        email: customer.email,
        gender: 0,
        id: customer.id,
        identityNumber: customer.identityNumber,
        imageUrl: customer.imageUrl,
        isBlocked: false,
        name: customer.name,
        neighbourhood: 'Caferağa',
        permissions: [
            '23a0092e-4aaa-425b-9217-ea5067eb434f',
            'ead7948d-972e-4327-bca7-844195c50d7d',
        ],
        phone: customer.phone,
        status: customer.status,
        surname: customer.surname,
        userId: customer.userId,
    }
}

export const accounts: EmployeeGetAccountsViewModel[] = Array.from(
    { length: 12 },
    (_, index) => ({
        balance: 250.5 * (index + 1),
        createDate: isoDay(index),
        creditBalance: 100 * index,
        currency: TRY_CURRENCY,
        debitBalance: 20 * index,
        iban: `TR33000610051978645784${String(1000 + index)}`,
        id: uuid('a', index),
        isDefault: index === 0,
        status: 0,
    })
)

export const referenceCodes: EmployeeGetReferenceCodesViewModel[] = [
    'YAZ2026',
    'ARKADAS50',
    'HOSGELDIN',
].map((code, index) => ({
    code,
    createDate: isoDay(index),
    id: uuid('f', index),
    isDefault: index === 0,
    referredAmount: 25,
    referrerAmount: 50,
    status: 0,
    userId: uuid('d', index),
}))

export const currencies: EmployeeGetCurrenciesViewModel[] = [
    {
        code: TRY_CURRENCY.code,
        createDate: '2026-01-01T00:00:00Z',
        id: TRY_CURRENCY.id,
        isSymbolOnRight: TRY_CURRENCY.isSymbolOnRight,
        status: 0,
        symbol: TRY_CURRENCY.symbol,
        title: TRY_CURRENCY.title,
        type: TRY_CURRENCY.type,
    },
]

export const dashboardInfo: EmployeeGetDashboardInfoViewModel = {
    dailyCancelAmount: 120,
    dailyCancelCount: 3,
    dailyCashbackAmount: 840,
    dailyCashbackCount: 64,
    dailyCreatedPhysicalCardCount: 11,
    dailyCreatedVirtualCardCount: 87,
    dailyDepositAmount: 182_400,
    dailyDepositCount: 412,
    dailyNewCompletedUserCount: 58,
    dailyNewUnCompletedUserCount: 21,
    dailyPaymentAmount: 96_300,
    dailyPaymentCount: 733,
    dailyPhysicalCardPaymentAmount: 12_100,
    dailyPhysicalCardPaymentCount: 90,
    dailyQrPaymentAmount: 7400,
    dailyQrPaymentCount: 51,
    dailyRefundAmount: 460,
    dailyRefundCount: 5,
    dailyTransferAmount: 54_800,
    dailyTransferCount: 301,
    dailyUserCount: 79,
    dailyVirtualCardPaymentAmount: 40_200,
    dailyVirtualCardPaymentCount: 318,
    dailyWithdrawAmount: 33_900,
    dailyWithdrawCount: 140,
    totalBalanceInWallet: 4_820_000,
    totalCompletedUserCount: 31_204,
    totalUnCompletedUserCount: 4120,
    totalUserCount: 35_324,
}
