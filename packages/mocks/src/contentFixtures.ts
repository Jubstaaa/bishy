import type {
    EmployeeGetFaqByIdViewModel,
    EmployeeGetFeedbackTemplateByIdViewModel,
    EmployeeGetSmsTemplateByIdViewModel,
} from '@bishy/api'

const stamp = { createDate: '2026-05-10T09:00:00Z', status: 0 } as const

export const faqs: EmployeeGetFaqByIdViewModel[] = [
    {
        ...stamp,
        id: 'fa000000-0000-4000-8000-000000000001',
        localizations: [
            {
                ...stamp,
                answer: 'Uygulamadan Kayıt ol adımlarını izleyebilirsin.',
                id: 'fa100000-0000-4000-8000-000000000001',
                languageCode: 'tr',
                question: 'Nasıl hesap açarım?',
            },
            {
                ...stamp,
                answer: 'Follow the sign-up steps in the app.',
                id: 'fa100000-0000-4000-8000-000000000002',
                languageCode: 'en',
                question: 'How do I open an account?',
            },
        ],
        platformType: 0,
        sequence: 1,
        userType: 0,
    },
    {
        ...stamp,
        createDate: '2026-05-11T09:00:00Z',
        id: 'fa000000-0000-4000-8000-000000000002',
        localizations: [
            {
                ...stamp,
                answer: 'Günlük limitler Ücretler ve limitler sayfasındadır.',
                id: 'fa100000-0000-4000-8000-000000000003',
                languageCode: 'tr',
                question: 'Limitlerim nedir?',
            },
        ],
        platformType: 1,
        sequence: 2,
        userType: 0,
    },
]

export const smsTemplates: EmployeeGetSmsTemplateByIdViewModel[] = [
    {
        ...stamp,
        id: 'a5000000-0000-4000-8000-000000000001',
        localizations: [
            {
                ...stamp,
                content: 'Bishy doğrulama kodun: {code}',
                id: 'a5100000-0000-4000-8000-000000000001',
                languageCode: 'tr',
            },
        ],
        userType: 0,
    },
    {
        ...stamp,
        createDate: '2026-05-11T09:00:00Z',
        id: 'a5000000-0000-4000-8000-000000000002',
        localizations: [
            {
                ...stamp,
                content: 'Hesabına para yatırıldı: {amount}',
                id: 'a5100000-0000-4000-8000-000000000002',
                languageCode: 'tr',
            },
        ],
        userType: 0,
    },
]

export const feedbackTemplates: EmployeeGetFeedbackTemplateByIdViewModel[] = [
    {
        ...stamp,
        id: 'fe000000-0000-4000-8000-000000000001',
        localizations: [
            {
                ...stamp,
                id: 'fe100000-0000-4000-8000-000000000001',
                languageCode: 'tr',
                message: 'Uygulama hakkında ne düşünüyorsun?',
                response: 'Geri bildirimin için teşekkürler.',
                title: 'Genel görüş',
            },
        ],
        platformType: 0,
        sequence: 1,
        type: 0,
        userType: 0,
    },
]
