import type {
    EmployeeGetBankAccountsViewModel,
    EmployeeGetCardsViewModel,
    EmployeeGetCustomerAuthorizationAttemptsViewModel,
    EmployeeGetNotificationsForEmployeeViewModel,
    EmployeeGetNotificationTemplatesWithParametersViewModel,
    EmployeeGetPermissionGroupsViewModel,
    EmployeeGetSmsTemplatesWithParametersViewModel,
    EmployeeGetSmsViewModel,
    EmployeeGetUnCompletedCustomerByIdViewModel,
    EmployeeGetUnCompletedCustomersViewModel,
    EmployeeGetUserFortuneWheelsViewModel,
    EmployeeGetUserNotesViewModel,
} from '@bishy/api'

const EMPTY_IMAGE = {}

const CUSTOMER_USER_ID = 'd0000000-0000-4000-8000-000000000000'

export const customerPermissionGroups: EmployeeGetPermissionGroupsViewModel[] =
    [
        {
            key: 'Account',
            name: 'Hesap',
            permissions: [
                {
                    id: '23a0092e-4aaa-425b-9217-ea5067eb434f',
                    key: 'DisplayAccount',
                    name: 'Hesapları görüntüle',
                    status: true,
                },
                {
                    id: 'ead7948d-972e-4327-bca7-844195c50d7d',
                    key: 'DisplayCard',
                    name: 'Kartları görüntüle',
                    status: true,
                },
                {
                    id: '5b1d7a6e-6f0b-4c6e-9a53-1f2d4b0f9a11',
                    key: 'CreateTransfer',
                    name: 'Transfer yap',
                    status: true,
                },
            ],
        },
    ]

export const bankAccounts: EmployeeGetBankAccountsViewModel[] = [
    {
        bankName: 'Akbank',
        createDate: '2026-06-01T10:00:00Z',
        darkImageUrl: EMPTY_IMAGE,
        iban: 'TR330006100519786457841326',
        id: 'b2000000-0000-4000-8000-000000000001',
        lightImageUrl: EMPTY_IMAGE,
        name: 'Maaş hesabım',
        status: 0,
    },
]

export const cards: EmployeeGetCardsViewModel[] = [
    {
        accountId: 'a1000000-0000-4000-8000-000000000001',
        createDate: '2026-06-02T10:00:00Z',
        id: 'c2000000-0000-4000-8000-000000000001',
        imageUrl: EMPTY_IMAGE,
        isVirtual: true,
        name: 'Sanal kartım',
        number: '5555 **** **** 4242',
        status: 0,
    },
]

export const wheelSpins: EmployeeGetUserFortuneWheelsViewModel[] = [
    {
        amount: 25,
        createDate: '2026-06-03T10:00:00Z',
        expireDate: '2026-07-03T10:00:00Z',
        fortuneWheelId: 'f3000000-0000-4000-8000-000000000001',
        id: 'd3000000-0000-4000-8000-000000000001',
        status: 0,
        type: 1,
        userId: CUSTOMER_USER_ID,
        userType: 0,
    },
]

export const userNotes: EmployeeGetUserNotesViewModel[] = [
    {
        content: 'Müşteri kart limitini sordu.',
        createDate: '2026-06-04T10:00:00Z',
        createdBy: 'Ayşe Demir',
        id: 'e4000000-0000-4000-8000-000000000001',
        status: 0,
        type: 1,
        userType: 0,
    },
]

export const smsLog: EmployeeGetSmsViewModel[] = [
    {
        content: 'Hesabınıza giriş yapıldı.',
        createDate: '2026-06-05T10:00:00Z',
        email: 'musteri0@bishy.example',
        id: 'a5000000-0000-4000-8000-000000000001',
        name: 'Mehmet',
        phone: '5550000000',
        status: 0,
        surname: 'Yılmaz',
    },
]

export const notificationLog: EmployeeGetNotificationsForEmployeeViewModel[] = [
    {
        content: 'Yeni kampanya seni bekliyor.',
        createDate: '2026-06-06T10:00:00Z',
        date: '2026-06-06T10:00:00Z',
        email: 'musteri0@bishy.example',
        fiatBalance: 0,
        id: 'a6000000-0000-4000-8000-000000000001',
        isRead: false,
        name: 'Mehmet',
        phoneNumber: '5550000000',
        pointBalance: 0,
        status: 0,
        surname: 'Yılmaz',
        title: 'Kampanya',
        type: 2,
    },
]

export const authorizationAttempts: EmployeeGetCustomerAuthorizationAttemptsViewModel[] =
    [
        {
            appInformation: '2.4.1',
            createDate: '2026-06-07T10:00:00Z',
            deviceId: 'device-1',
            deviceName: 'iPhone 15',
            ipAddress: '10.0.0.8',
            isSuccess: true,
            latitude: 41,
            longitude: 29,
            operatingSystem: 'iOS 18',
            status: 0,
        },
    ]

export const smsTemplatesWithParameters: EmployeeGetSmsTemplatesWithParametersViewModel[] =
    [
        {
            content: 'Merhaba {name}, kodun {code}.',
            createDate: '2026-06-01T10:00:00Z',
            id: 'a7000000-0000-4000-8000-000000000001',
            parameters: [
                {
                    createDate: '2026-06-01T10:00:00Z',
                    fieldType: 3,
                    id: 'a7100000-0000-4000-8000-000000000001',
                    name: 'Ad',
                    status: 0,
                    tag: '{name}',
                },
            ],
            status: 0,
            userType: 0,
        },
    ]

export const notificationTemplatesWithParameters: EmployeeGetNotificationTemplatesWithParametersViewModel[] =
    [
        {
            content: 'Cashback hesabına yattı.',
            createDate: '2026-06-01T10:00:00Z',
            id: 'a8000000-0000-4000-8000-000000000001',
            imageUrl: EMPTY_IMAGE,
            notificationTemplateConfigId:
                'a8100000-0000-4000-8000-000000000001',
            parameters: [
                {
                    createDate: '2026-06-01T10:00:00Z',
                    fieldType: 4,
                    id: 'a8200000-0000-4000-8000-000000000001',
                    name: 'Tutar',
                    status: 0,
                    tag: '{amount}',
                },
            ],
            platformType: 0,
            status: 0,
            title: 'Cashback bildirimi',
            type: 1,
            userType: 0,
        },
    ]

export const uncompletedCustomers: EmployeeGetUnCompletedCustomersViewModel[] =
    [
        {
            createDate: '2026-06-08T10:00:00Z',
            email: 'yarim@bishy.example',
            identityNumber: '',
            name: 'Kerem',
            phone: '5559990000',
            status: 0,
            surname: 'Tan',
            userId: 'd9000000-0000-4000-8000-000000000001',
        },
    ]

export const uncompletedCustomerDetail: EmployeeGetUnCompletedCustomerByIdViewModel =
    {
        address: 'Atatürk Cd. No 5',
        birthday: '1992-02-02T00:00:00Z',
        blockStatus: 0,
        city: 'Ankara',
        country: 'Türkiye',
        createDate: '2026-06-08T10:00:00Z',
        dialCode: '+90',
        district: 'Çankaya',
        email: 'yarim@bishy.example',
        gender: 1,
        id: 'd9000000-0000-4000-8000-000000000001',
        identityNumber: '12345678901',
        imageUrl: EMPTY_IMAGE,
        isBlocked: false,
        name: 'Kerem',
        neighbourhood: 'Kızılay',
        phone: '5559990000',
        status: 0,
        surname: 'Tan',
    }
