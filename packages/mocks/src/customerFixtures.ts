import type {
    CustomerGetAccountsForCustomerViewModel,
    CustomerGetAccountSummaryForCustomerViewModel,
    CustomerGetCardByIdForCustomerViewModel,
    CustomerGetCashbacksForCustomerViewModel,
    CustomerGetCustomerUserByTokenViewModel,
    CustomerGetFaqsForCustomerViewModel,
    CustomerGetTransactionReceiptByIdForCustomerViewModel,
    CustomerGetTransactionsForCustomerViewModel,
    TransactionType,
} from '@bishy/api'

import { TRY_CURRENCY } from './fixtures'

const EMPTY_IMAGE = {}
const USER_ID = 'c1000000-0000-4000-8000-000000000001'

const POINT_CURRENCY = {
    code: 'BSP',
    id: '6c0b7f3e-0000-4000-8000-000000000002',
    isSymbolOnRight: true,
    pattern: '#,##0',
    symbol: 'P',
    title: 'Bishy Puan',
    type: 1,
} as const

export const DEFAULT_ACCOUNT_ID = 'a1000000-0000-4000-8000-000000000001'
const POINT_ACCOUNT_ID = 'a1000000-0000-4000-8000-000000000002'

export const customerProfile: CustomerGetCustomerUserByTokenViewModel = {
    accountCode: 'BSH-4821-7730',
    blockStatus: 0,
    canRequestCard: true,
    createDate: '2025-11-02T09:00:00Z',
    dialCode: '+90',
    email: 'elif.yilmaz@example.com',
    id: USER_ID,
    imageUrl: EMPTY_IMAGE,
    isAddressVerified: true,
    isEmailVerified: true,
    isFortuneWheelAgreementAccepted: true,
    isPasswordExpired: false,
    name: 'Elif',
    permissions: [
        'b1000000-0000-4000-8000-000000000001',
        'b1000000-0000-4000-8000-000000000002',
    ],
    phone: '5551234567',
    referenceCode: 'ELIF2025',
    status: 0,
    surname: 'Yılmaz',
}

type Title = [string, TransactionType, number]

const FIRST_TITLE: Title = ['Kahve Dünyası', 3, -145.5]
const TITLES: Title[] = [
    ['Kahve Dünyası', 3, -145.5],
    ['Maaş', 4, 32000],
    ['Ayşe Demir', 6, -750],
    ['Cashback', 5, 12.35],
    ['Migros', 3, -482.9],
    ['Mehmet Kaya', 6, 1200],
    ['İşlem ücreti', 9, -2.5],
]

function transaction(
    index: number,
    currency: typeof POINT_CURRENCY | typeof TRY_CURRENCY = TRY_CURRENCY
): CustomerGetTransactionsForCustomerViewModel {
    const [title, type, amount] = TITLES[index % TITLES.length] ?? FIRST_TITLE
    return {
        amount,
        balance: 24580.75 - index * 10,
        channelType: type === 3 ? 5 : 4,
        currency,
        darkImageUrl: EMPTY_IMAGE,
        date: new Date(Date.UTC(2026, 10, 28 - index, 12, 30)).toISOString(),
        description: `${title} işlemi`,
        fee: 0,
        id: `d1000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
        lightImageUrl: EMPTY_IMAGE,
        number: `TX${String(1000 + index)}`,
        title,
        total: amount,
        type,
    }
}

export const transactions = Array.from({ length: 37 }, (_, index) =>
    transaction(index)
)

export const customerAccounts: CustomerGetAccountsForCustomerViewModel[] = [
    {
        balance: 24580.75,
        canCreate: false,
        creditBalance: 0,
        currency: TRY_CURRENCY,
        darkGradientColors: [],
        gradientStops: [],
        iban: 'TR120006200000012345678901',
        id: DEFAULT_ACCOUNT_ID,
        imageUrl: EMPTY_IMAGE,
        isCreated: true,
        isDefault: true,
        isNotificationRequested: false,
        lastTransactions: transactions.slice(0, 5),
        lightGradientColors: [],
        title: 'Türk Lirası',
        transferableBalance: 24000,
        withdrawableBalance: 24000,
    },
    {
        balance: 1840,
        canCreate: false,
        creditBalance: 0,
        currency: POINT_CURRENCY,
        darkGradientColors: [],
        gradientStops: [],
        iban: '',
        id: POINT_ACCOUNT_ID,
        imageUrl: EMPTY_IMAGE,
        isCreated: true,
        isDefault: false,
        isNotificationRequested: false,
        lastTransactions: [],
        lightGradientColors: [],
        title: 'Bishy Puan',
        transferableBalance: 0,
        withdrawableBalance: 0,
    },
    {
        balance: 0,
        canCreate: true,
        creditBalance: 0,
        currency: {
            ...TRY_CURRENCY,
            code: 'USD',
            id: '6c0b7f3e-0000-4000-8000-000000000003',
            symbol: '$',
            title: 'Amerikan Doları',
        },
        darkGradientColors: [],
        gradientStops: [],
        iban: '',
        id: 'a1000000-0000-4000-8000-000000000003',
        imageUrl: EMPTY_IMAGE,
        isCreated: false,
        isDefault: false,
        isNotificationRequested: false,
        lastTransactions: [],
        lightGradientColors: [],
        title: 'Amerikan Doları',
        transferableBalance: 0,
        withdrawableBalance: 0,
    },
]

export const accountSummary: CustomerGetAccountSummaryForCustomerViewModel = {
    depositMoney: 32000,
    earnedPoints: 120,
    fiatCurrency: TRY_CURRENCY,
    incomingCashBack: 86.4,
    incomingTransfer: 1200,
    outgoingBillPayment: 0,
    outgoingPhysicalCard: 1450.5,
    outgoingQr: 0,
    outgoingTransfer: 750,
    outgoingVirtualCard: 482.9,
    pointCurrency: POINT_CURRENCY,
    totalIncoming: 33286.4,
    totalOutgoing: 2683.4,
    withdrawMoney: 0,
}

export const cards: CustomerGetCardByIdForCustomerViewModel[] = [
    {
        createDate: '2025-11-05T09:00:00Z',
        cvv: '123',
        holder: 'ELIF YILMAZ',
        id: 'f1000000-0000-4000-8000-000000000001',
        imageUrl: EMPTY_IMAGE,
        isActive: true,
        isBlocked: false,
        isVirtual: true,
        limit: 0,
        month: '08',
        name: 'Bishy Sanal Kart',
        number: '5400123412341234',
        status: 0,
        useContactlessPayment: false,
        useOnlinePayment: true,
        year: '29',
    },
    {
        createDate: '2025-12-01T09:00:00Z',
        cvv: '456',
        holder: 'ELIF YILMAZ',
        id: 'f1000000-0000-4000-8000-000000000002',
        imageUrl: EMPTY_IMAGE,
        isActive: false,
        isBlocked: true,
        isVirtual: false,
        limit: 0,
        month: '11',
        name: 'Bishy Fiziksel Kart',
        number: '5400987698765678',
        status: 0,
        useContactlessPayment: true,
        useOnlinePayment: true,
        year: '30',
    },
]

export const cashbacks: CustomerGetCashbacksForCustomerViewModel[] = [
    ['Kahve Dünyası', 10, 50],
    ['Migros', 5, 100],
    ['Shell', 3, 75],
].map(([title, discount, maxDiscountAmount], index) => ({
    campaignUsageAmountType: 0,
    createDate: '2026-10-01T09:00:00Z',
    currency: TRY_CURRENCY,
    darkImageUrl: EMPTY_IMAGE,
    description: `${String(title)} harcamalarında %${String(discount)} geri kazan.`,
    discount: Number(discount),
    discountType: 0,
    endDate: null,
    id: `e1000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
    lightImageUrl: EMPTY_IMAGE,
    maxDiscountAmount: Number(maxDiscountAmount),
    startDate: '2026-10-01T00:00:00Z',
    status: 0,
    termsOfUse: 'Kampanya koşulları geçerlidir.',
    title: String(title),
}))

export const accountLimits = {
    fees: [
        {
            amount: 0,
            currency: TRY_CURRENCY,
            description: 'Bishy hesapları arası transfer',
            title: 'Bishy transferi',
        },
        {
            amount: 5,
            currency: TRY_CURRENCY,
            description: 'Başka bir bankaya EFT',
            title: 'Banka transferi',
        },
    ],
    limits: [
        {
            currency: TRY_CURRENCY,
            daily: 50000,
            description: 'Hesaptan çıkan toplam tutar',
            monthly: 250000,
            title: 'Para çıkışı',
        },
        {
            currency: TRY_CURRENCY,
            daily: null,
            description: 'Hesaba giren toplam tutar',
            monthly: null,
            title: 'Para girişi',
        },
    ],
}

export function receiptOf(
    item: CustomerGetTransactionsForCustomerViewModel
): CustomerGetTransactionReceiptByIdForCustomerViewModel {
    return {
        amount: item.amount,
        createDate: item.date,
        currency: item.currency,
        date: item.date,
        description: item.description ?? '',
        fee: item.fee,
        id: item.id,
        number: item.number ?? '',
        receiverIban: 'TR330006100519786457841326',
        receiverName: item.title,
        senderAccountCode: customerProfile.accountCode,
        senderName: `${customerProfile.name} ${customerProfile.surname}`,
        status: 0,
        type: item.type,
    }
}
export const faqs: CustomerGetFaqsForCustomerViewModel[] = [
    [
        'Cashback ne zaman hesabıma geçer?',
        'Harcamandan sonraki gün hesabına yatar.',
    ],
    [
        'Kartımı kaybedersem ne yapmalıyım?',
        'Uygulamadan kartını bloke edebilirsin.',
    ],
].map(([question, answer], index) => ({
    answer: String(answer),
    createDate: '2026-01-01T00:00:00Z',
    id: `fa000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
    question: String(question),
    sequence: 2 - index,
    status: 0,
}))
