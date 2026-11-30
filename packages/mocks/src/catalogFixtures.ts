import type {
    EmployeeGetCardTypeByIdViewModel,
    EmployeeGetOrganizationByIdViewModel,
    EmployeeGetOrganizationCategoryByIdViewModel,
} from '@bishy/api'

const stamp = { createDate: '2026-01-10T09:00:00Z', status: 0 } as const

const image = (name: string) => ({
    large: `https://cdn.bishy.example/${name}-large.png`,
    small: `https://cdn.bishy.example/${name}-small.png`,
    thumbnail: `https://cdn.bishy.example/${name}-thumb.png`,
})

export const organizationCategories: EmployeeGetOrganizationCategoryByIdViewModel[] =
    [
        {
            ...stamp,
            darkImageUrl: image('food-dark'),
            id: 'c1000000-0000-4000-8000-000000000001',
            lightImageUrl: image('food-light'),
            localizations: [
                {
                    ...stamp,
                    id: 'c1100000-0000-4000-8000-000000000001',
                    languageCode: 'tr',
                    title: 'Yeme içme',
                },
            ],
        },
    ]

export const sampleOrganization: EmployeeGetOrganizationByIdViewModel = {
    ...stamp,
    definitionKey: 'kahve-dunyasi',
    id: 'c2000000-0000-4000-8000-000000000001',
    imageUrl: image('kahve'),
    name: 'Kahve Dünyası',
    organizationCategory: {
        ...stamp,
        id: 'c1000000-0000-4000-8000-000000000001',
        title: 'Yeme içme',
    },
}

export const organizations: EmployeeGetOrganizationByIdViewModel[] = [
    sampleOrganization,
]

export const cardTypes: EmployeeGetCardTypeByIdViewModel[] = [
    {
        ...stamp,
        id: 'c3000000-0000-4000-8000-000000000001',
        isVirtual: false,
        localizations: [
            {
                ...stamp,
                description: 'Fiziksel Bishy kartı',
                id: 'c3100000-0000-4000-8000-000000000001',
                imageUrl: image('card'),
                languageCode: 'tr',
                name: 'Bishy Kart',
            },
        ],
        productCode: 'BISHY-001',
    },
]
