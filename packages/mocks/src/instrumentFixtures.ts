import type {
    CustomerGetBankAccountByIdForCustomerViewModel,
    CustomerGetBankCardByIdForCustomerViewModel,
    CustomerGetCardTypesForCustomerViewModel,
} from '@bishy/api'

const EMPTY_IMAGE = {}

export const bankAccounts: CustomerGetBankAccountByIdForCustomerViewModel[] = [
    {
        bankName: 'Garanti BBVA',
        createDate: '2025-06-01T09:00:00Z',
        darkImageUrl: EMPTY_IMAGE,
        iban: 'TR330006100519786457841326',
        id: 'ba000000-0000-4000-8000-000000000001',
        lightImageUrl: EMPTY_IMAGE,
        name: 'Elif Yılmaz',
        status: 0,
    },
]

export const bankCards: CustomerGetBankCardByIdForCustomerViewModel[] = [
    {
        createDate: '2025-07-01T09:00:00Z',
        darkImageUrl: EMPTY_IMAGE,
        id: 'bc000000-0000-4000-8000-000000000001',
        lightImageUrl: EMPTY_IMAGE,
        name: 'Maaş kartım',
        number: '4543600000005678',
        status: 0,
    },
]

export const customerCardTypes: CustomerGetCardTypesForCustomerViewModel[] = [
    {
        createDate: '2025-01-01T00:00:00Z',
        description: 'İnternet alışverişleri için anında oluşturulur.',
        id: 'c7000000-0000-4000-8000-000000000001',
        imageUrl: EMPTY_IMAGE,
        isVirtual: true,
        name: 'Bishy Sanal Kart',
        status: 0,
    },
    {
        createDate: '2025-01-01T00:00:00Z',
        description: 'Mağazalarda temassız ödeme için adresine gönderilir.',
        id: 'c7000000-0000-4000-8000-000000000002',
        imageUrl: EMPTY_IMAGE,
        isVirtual: false,
        name: 'Bishy Fiziksel Kart',
        status: 0,
    },
]
