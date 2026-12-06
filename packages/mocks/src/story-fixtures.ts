import type {
    EmployeeGetByIdChangelogStoryViewModel,
    EmployeeGetStoryByIdViewModel,
    EmployeeGetStoryCategoryByIdViewModel,
} from '@bishy/api'

const stamp = { createDate: '2026-04-01T09:00:00Z', status: 0 } as const

const image = (name: string) => ({
    large: `https://cdn.bishy.example/${name}-large.png`,
    small: `https://cdn.bishy.example/${name}-small.png`,
})

const sampleStoryCategory: EmployeeGetStoryCategoryByIdViewModel = {
    ...stamp,
    id: '5c000000-0000-4000-8000-000000000001',
    localizations: [
        {
            ...stamp,
            darkImageUrl: image('kampanya-dark'),
            id: '5c100000-0000-4000-8000-000000000001',
            languageCode: 'tr',
            lightImageUrl: image('kampanya-light'),
            title: 'Kampanyalar',
        },
    ],
    sequence: 1,
}

export const storyCategoryRows: EmployeeGetStoryCategoryByIdViewModel[] = [
    sampleStoryCategory,
]

export const sampleStory: EmployeeGetStoryByIdViewModel = {
    ...stamp,
    content: 'https://bishy.com.tr/cashback',
    endDate: '2026-12-31T20:59:00Z',
    id: '57000000-0000-4000-8000-000000000001',
    localizations: [
        {
            ...stamp,
            description: 'Yılbaşı cashback fırsatları',
            id: '57100000-0000-4000-8000-000000000001',
            imageUrl: {},
            languageCode: 'tr',
            videoUrl: 'https://storage.googleapis.com/bishy/yilbasi.mp4',
        },
    ],
    platformType: 0,
    sequence: 1,
    startDate: '2026-12-01T00:00:00Z',
    storyCategory: {
        ...stamp,
        darkImageUrl: image('kampanya-dark'),
        id: sampleStoryCategory.id,
        lightImageUrl: image('kampanya-light'),
        sequence: 1,
        title: 'Kampanyalar',
    },
    type: 1,
    userType: 0,
}

export const storyRows: EmployeeGetStoryByIdViewModel[] = [sampleStory]

export type ChangelogStoryRow = EmployeeGetByIdChangelogStoryViewModel & {
    createDate: string
    id: string
}

const sampleChangelogStory: ChangelogStoryRow = {
    ...stamp,
    androidAppVersion: '3.4.0',
    harmonyOsAppVersion: '3.4.0',
    id: 'c5000000-0000-4000-8000-000000000001',
    iosAppVersion: '3.4.0',
    localizations: [
        {
            id: 'c5100000-0000-4000-8000-000000000001',
            imageUrl: image('yenilikler'),
            languageCode: 'tr',
            status: 0,
        },
    ],
    name: 'Sürüm 3.4 yenilikleri',
    sequence: 1,
}

export const changelogStoryRows: ChangelogStoryRow[] = [sampleChangelogStory]
