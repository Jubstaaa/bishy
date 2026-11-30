import type {
    EmployeeGetNotificationTemplateByIdViewModel,
    EmployeeGetNotificationTemplateConfigByIdViewModel,
    EmployeeGetTemplateParameterByIdViewModel,
} from '@bishy/api'

const stamp = { createDate: '2026-03-10T09:00:00Z', status: 0 } as const

export const sampleConfig = {
    androidChannelId: 'transactions',
    createDate: stamp.createDate,
    id: 'f3000000-0000-4000-8000-000000000001',
    sound: 'default',
    status: 0,
    title: 'İşlem bildirimleri',
} as const

export const templateParameters: EmployeeGetTemplateParameterByIdViewModel[] = [
    {
        ...stamp,
        databaseField: 'Name',
        fieldType: 3,
        id: 'f2000000-0000-4000-8000-000000000001',
        localizations: [
            {
                ...stamp,
                id: 'f2100000-0000-4000-8000-000000000001',
                languageCode: 'tr',
                name: 'Müşteri adı',
            },
        ],
        tag: '{name}',
    },
    {
        ...stamp,
        createDate: '2026-03-11T09:00:00Z',
        databaseField: null,
        fieldType: 4,
        id: 'f2000000-0000-4000-8000-000000000002',
        localizations: [
            {
                ...stamp,
                id: 'f2100000-0000-4000-8000-000000000002',
                languageCode: 'tr',
                name: 'Tutar',
            },
        ],
        tag: '{amount}',
    },
]

export const notificationTemplateConfigs: EmployeeGetNotificationTemplateConfigByIdViewModel[] =
    [
        {
            ...stamp,
            androidChannelId: 'transactions',
            id: 'f3000000-0000-4000-8000-000000000001',
            localizations: [
                {
                    ...stamp,
                    id: 'f3100000-0000-4000-8000-000000000001',
                    languageCode: 'tr',
                    title: 'İşlem bildirimleri',
                },
            ],
            sound: 'default',
        },
    ]

export const notificationTemplates: EmployeeGetNotificationTemplateByIdViewModel[] =
    [
        {
            ...stamp,
            id: 'f4000000-0000-4000-8000-000000000001',
            localizations: [
                {
                    ...stamp,
                    content: 'Hesabına {amount} yatırıldı.',
                    id: 'f4100000-0000-4000-8000-000000000001',
                    imageUrl: {},
                    languageCode: 'tr',
                    title: 'Para yatırıldı',
                },
            ],
            notificationTemplateConfig: sampleConfig,
            platformType: 0,
            type: 1,
            userType: 0,
        },
    ]
