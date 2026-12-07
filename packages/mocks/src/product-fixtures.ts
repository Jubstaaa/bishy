import type {
    EmployeeGetProductByIdViewModel,
    EmployeeGetProductPurchaseHistoriesViewModel,
    EmployeeGetProductStockByIdViewModel,
    EmployeeGetProductStocksViewModel,
} from '@bishy/api'

import { DeliveryStatus, EntityStatus, ProductType } from '@bishy/api'

import { customers } from './fixtures'

const stamp = {
    createDate: '2026-04-01T09:00:00Z',
    status: EntityStatus.ACTIVE,
} as const

const image = (name: string) => ({
    large: `https://cdn.bishy.example/${name}-large.png`,
    small: `https://cdn.bishy.example/${name}-small.png`,
})

export type ProductRow = EmployeeGetProductByIdViewModel & {
    createDate: string
}

export const productRows: ProductRow[] = [
    {
        ...stamp,
        amount: 500,
        code: 'GIFT-500',
        id: '9a000000-0000-4000-8000-000000000001',
        localizations: [
            {
                ...stamp,
                darkImageUrl: image('hediye-dark'),
                description: '500 TL değerinde dijital hediye kartı',
                id: '9a100000-0000-4000-8000-000000000001',
                languageCode: 'tr',
                lightImageUrl: image('hediye-light'),
                name: 'Hediye kartı 500 TL',
            },
        ],
        type: ProductType.GIFT_CARD,
    },
]

export type PurchaseHistoryRow =
    EmployeeGetProductPurchaseHistoriesViewModel & { customerId: string }

export const purchaseHistoryRows: PurchaseHistoryRow[] = [
    {
        customerId: customers[0]?.id ?? '',
        darkImageUrl: image('hediye-dark'),
        id: '9b000000-0000-4000-8000-000000000001',
        lightImageUrl: image('hediye-light'),
        name: 'Hediye kartı 500 TL',
        purchaseAmount: 500,
        purchaseDate: '2026-05-02T10:30:00Z',
    },
]

export type ProductStockRow = EmployeeGetProductStockByIdViewModel &
    EmployeeGetProductStocksViewModel

const giftCard = {
    productCode: 'GIFT-500',
    productDarkImageUrl: image('hediye-dark'),
    productId: '9a000000-0000-4000-8000-000000000001',
    productLightImageUrl: image('hediye-light'),
    productName: 'Hediye kartı 500 TL',
}

export const productStockRows: ProductStockRow[] = [
    {
        ...stamp,
        ...giftCard,
        deliveryStatus: DeliveryStatus.NONE,
        id: '9c000000-0000-4000-8000-000000000001',
        value: 'BISHY-500-AAAA',
    },
    {
        ...stamp,
        ...giftCard,
        customerAccountCode: customers[0]?.accountCode ?? '',
        customerEmail: customers[0]?.email ?? '',
        customerFullName: 'Ayşe Yılmaz',
        customerId: customers[0]?.id ?? '',
        customerPhone: customers[0]?.phone ?? '',
        deliveryStatus: DeliveryStatus.DELIVERED,
        id: '9c000000-0000-4000-8000-000000000002',
        value: 'BISHY-500-BBBB',
    },
]
