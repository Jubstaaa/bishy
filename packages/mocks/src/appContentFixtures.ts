import type {
    EmployeeGetByIdChangelogStoryViewModel,
    EmployeeGetCurrencyByIdViewModel,
    EmployeeGetFortuneWheelsViewModel,
    EmployeeGetSplashByIdViewModel,
    EmployeeGetStoryByIdViewModel,
    EmployeeGetStoryCategoryByIdViewModel,
    EmployeeGetUserFortuneWheelsViewModel,
} from '@bishy/api'

import { TRY_CURRENCY } from './fixtures'

const stamp = { createDate: '2026-04-01T09:00:00Z', status: 0 } as const

const image = (name: string) => ({
    large: `https://cdn.bishy.example/${name}-large.png`,
    small: `https://cdn.bishy.example/${name}-small.png`,
    thumbnail: `https://cdn.bishy.example/${name}-thumb.png`,
})

export const sampleSplash: EmployeeGetSplashByIdViewModel = {
    ...stamp,
    endDate: '2026-06-30T20:59:00Z',
    id: 'a5000000-0000-4000-8000-000000000001',
    imageUrl: image('yaz-splash'),
    name: 'Yaz kampanyası',
    onlyUseTime: true,
    startDate: '2026-06-01T00:00:00Z',
}

export const splashes: EmployeeGetSplashByIdViewModel[] = [
    sampleSplash,
    {
        ...stamp,
        createDate: '2026-04-02T09:00:00Z',
        endDate: '2026-12-31T20:59:00Z',
        id: 'a5000000-0000-4000-8000-000000000002',
        imageUrl: image('yilbasi-splash'),
        name: 'Yılbaşı',
        onlyUseTime: false,
        startDate: '2026-12-15T00:00:00Z',
    },
]

export const sampleWheel: EmployeeGetFortuneWheelsViewModel = {
    ...stamp,
    amount: 10,
    id: 'f0000000-0000-4000-8000-000000000001',
    probability: 40,
    sequence: 1,
    type: 1,
}

export const fortuneWheels: EmployeeGetFortuneWheelsViewModel[] = [
    sampleWheel,
    {
        ...stamp,
        amount: 0,
        id: 'f0000000-0000-4000-8000-000000000002',
        probability: 50,
        sequence: 2,
        type: 0,
    },
    {
        ...stamp,
        amount: 0,
        id: 'f0000000-0000-4000-8000-000000000003',
        probability: 10,
        sequence: 3,
        type: 2,
    },
]

export const userFortuneWheels: EmployeeGetUserFortuneWheelsViewModel[] = [
    {
        ...stamp,
        amount: 10,
        expireDate: '2026-04-08T09:00:00Z',
        fortuneWheelId: 'f0000000-0000-4000-8000-000000000001',
        id: 'e0000000-0000-4000-8000-000000000001',
        name: 'Ayşe',
        surname: 'Yılmaz',
        type: 1,
        userId: 'd0000000-0000-4000-8000-000000000001',
        userType: 0,
    },
    {
        ...stamp,
        amount: 0,
        createDate: '2026-04-02T09:00:00Z',
        expireDate: '2026-04-09T09:00:00Z',
        fortuneWheelId: 'f0000000-0000-4000-8000-000000000003',
        id: 'e0000000-0000-4000-8000-000000000002',
        name: 'Mehmet',
        surname: 'Demir',
        type: 2,
        userId: 'd0000000-0000-4000-8000-000000000002',
        userType: 0,
    },
]

export const currencyRows: EmployeeGetCurrencyByIdViewModel[] = [
    {
        ...stamp,
        accountDarkGradientColors: [4278190080, 4281545523],
        accountGradientStops: [0, 100],
        accountImageUrl: image('try-account'),
        accountLightGradientColors: [4278226175, 4283215696],
        canCreateAccount: true,
        code: TRY_CURRENCY.code,
        id: TRY_CURRENCY.id,
        isSymbolOnRight: TRY_CURRENCY.isSymbolOnRight,
        localizations: [
            {
                ...stamp,
                accountTitle: 'Türk Lirası Hesabı',
                id: 'c1000000-0000-4000-8000-000000000001',
                languageCode: 'tr',
                symbol: TRY_CURRENCY.symbol,
                title: TRY_CURRENCY.title,
            },
        ],
        pattern: TRY_CURRENCY.pattern,
        type: TRY_CURRENCY.type,
    },
]

export const storyCategories: EmployeeGetStoryCategoryByIdViewModel[] = [
    {
        ...stamp,
        id: '57000000-0000-4000-8000-000000000001',
        localizations: [
            {
                ...stamp,
                darkImageUrl: image('kampanya-dark'),
                id: '57100000-0000-4000-8000-000000000001',
                languageCode: 'tr',
                lightImageUrl: image('kampanya-light'),
                title: 'Kampanyalar',
            },
        ],
        sequence: 1,
    },
]

export const stories: EmployeeGetStoryByIdViewModel[] = [
    {
        ...stamp,
        content: 'https://bishy.com.tr/cashback',
        id: '57000000-0000-4000-8000-000000000011',
        localizations: [
            {
                ...stamp,
                description: 'Yaz fırsatları başladı',
                id: '57100000-0000-4000-8000-000000000011',
                imageUrl: image('yaz-story'),
                languageCode: 'tr',
            },
        ],
        platformType: 0,
        sequence: 1,
        startDate: '2026-06-01T00:00:00Z',
        storyCategory: {
            ...stamp,
            darkImageUrl: image('kampanya-dark'),
            id: '57000000-0000-4000-8000-000000000001',
            lightImageUrl: image('kampanya-light'),
            sequence: 1,
            title: 'Kampanyalar',
        },
        type: 1,
        userType: 0,
    },
]

export type ChangelogStoryRow = EmployeeGetByIdChangelogStoryViewModel & {
    createDate: string
    id: string
}

export const changelogStories: ChangelogStoryRow[] = [
    {
        ...stamp,
        androidAppVersion: '2.4.0',
        harmonyOsAppVersion: '2.4.0',
        id: '57000000-0000-4000-8000-000000000021',
        iosAppVersion: '2.4.1',
        localizations: [
            {
                id: '57100000-0000-4000-8000-000000000021',
                imageUrl: image('surum-241'),
                languageCode: 'tr',
                status: 0,
            },
        ],
        name: 'Sürüm 2.4',
        sequence: 1,
        status: 0,
    },
]
