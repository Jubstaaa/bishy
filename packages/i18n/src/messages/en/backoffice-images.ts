import type { backofficeImages as source } from '../tr/backoffice-images'
import type { Translated } from '../types'

export const backofficeImages = {
    cardTypes: {
        columns: {
            createDate: 'Created',
            description: 'Description',
            image: 'Image',
            imageUrl: 'Image',
            isVirtual: 'Virtual card',
            name: 'Name',
            productCode: 'Product code',
            status: 'Status',
        },
        create: { title: 'Add card type' },
        edit: { title: 'Edit card type' },
        filters: {
            isVirtual: 'Virtual',
            name: 'Name',
            productCode: 'Product code',
            status: 'Status',
        },
        show: { title: 'Card type details' },
        title: 'Card types',
    },
    organizationCategories: {
        columns: {
            createDate: 'Created',
            darkImageUrl: 'Dark theme image',
            lightImageUrl: 'Light theme image',
            status: 'Status',
            title: 'Title',
        },
        create: { title: 'Add organization category' },
        edit: { title: 'Edit organization category' },
        filters: {
            status: 'Status',
            title: 'Title',
        },
        show: { title: 'Organization category details' },
        title: 'Organization categories',
    },
    organizations: {
        columns: {
            category: 'Category',
            createDate: 'Created',
            definitionKey: 'Definition key',
            imageUrl: 'Image',
            name: 'Name',
            status: 'Status',
        },
        create: { title: 'Add organization' },
        edit: { title: 'Edit organization' },
        filters: {
            name: 'Name',
            status: 'Status',
        },
        show: { title: 'Organization details' },
        title: 'Organizations',
    },
} as const satisfies Translated<typeof source>
