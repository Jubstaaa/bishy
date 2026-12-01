import type {
    CustomerGetFortuneWheelsForCustomerViewModel,
    CustomerGetProductByIdForCustomerViewModel,
    CustomerGetProductPurchaseHistoriesForCustomerViewModel,
    CustomerGetProductsForCustomerViewModel,
    CustomerGetStoryCategoriesForCustomerViewModel,
    CustomerGetUserFortuneWheelForCustomerViewModel,
} from '@bishy/api'

const EMPTY_IMAGE = {}

export const wheelItems: CustomerGetFortuneWheelsForCustomerViewModel[] = [
    [0, 0],
    [1, 50],
    [2, 0],
    [1, 100],
    [0, 0],
    [1, 250],
].map(([type, amount], index) => ({
    amount: Number(amount),
    id: `d1000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
    sequence: index,
    type: Number(type) as 0 | 1 | 2,
}))

export const SPIN_RESULT_ID = wheelItems[3]?.id ?? ''

export const wheelHistory: CustomerGetUserFortuneWheelForCustomerViewModel[] = [
    {
        amount: 100,
        date: '2026-11-20T10:00:00Z',
        id: 'd2000000-0000-4000-8000-000000000001',
        type: 1,
    },
    {
        amount: 0,
        date: '2026-11-17T10:00:00Z',
        id: 'd2000000-0000-4000-8000-000000000002',
        type: 0,
    },
]

export const products: CustomerGetProductsForCustomerViewModel[] = [
    ['Kahve Kuponu', 500],
    ['Sinema Bileti', 1500],
    ['Hediye Çeki', 5000],
].map(([name, amount], index) => ({
    amount: Number(amount),
    code: `P${String(index)}`,
    darkImageUrl: EMPTY_IMAGE,
    description: `${String(name)} açıklaması`,
    id: `a2000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
    lightImageUrl: EMPTY_IMAGE,
    name: String(name),
    type: 0,
}))

export const productDetail = (
    product: CustomerGetProductsForCustomerViewModel
): CustomerGetProductByIdForCustomerViewModel => ({
    amount: product.amount,
    code: product.code,
    id: product.id,
    localizations: [
        {
            createDate: '2026-10-01T09:00:00Z',
            darkImageUrl: EMPTY_IMAGE,
            description: `${product.name} açıklaması`,
            id: product.id.replace('a2', 'b2'),
            languageCode: 'tr',
            lightImageUrl: EMPTY_IMAGE,
            name: product.name,
            status: 0,
        },
    ],
    type: product.type,
})

export const purchaseHistory: CustomerGetProductPurchaseHistoriesForCustomerViewModel[] =
    [
        {
            darkImageUrl: EMPTY_IMAGE,
            id: 'd3000000-0000-4000-8000-000000000001',
            lightImageUrl: EMPTY_IMAGE,
            name: 'Kahve Kuponu',
            purchaseAmount: 500,
            purchaseDate: '2026-11-10T10:00:00Z',
        },
    ]

export const storyCategories: CustomerGetStoryCategoriesForCustomerViewModel[] =
    [
        {
            darkImageUrl: EMPTY_IMAGE,
            id: 'd4000000-0000-4000-8000-000000000001',
            lightImageUrl: EMPTY_IMAGE,
            sequence: 0,
            stories: [
                {
                    content: '',
                    description: 'Yeni kampanya',
                    id: 'd5000000-0000-4000-8000-000000000001',
                    imageUrl: EMPTY_IMAGE,
                    isViewed: false,
                    sequence: 0,
                    type: 0,
                },
                {
                    content: '',
                    description: 'Çarkı çevir',
                    id: 'd5000000-0000-4000-8000-000000000002',
                    imageUrl: EMPTY_IMAGE,
                    isViewed: false,
                    sequence: 1,
                    type: 3,
                },
            ],
            title: 'Duyurular',
        },
    ]
