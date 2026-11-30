import type {
    EmployeeGetCallRequestByIdViewModel,
    EmployeeGetContactByIdViewModel,
    EmployeeGetFeedbackByIdViewModel,
    EmployeeGetVposApplyByIdViewModel,
} from '@bishy/api'

export const feedbacks: EmployeeGetFeedbackByIdViewModel[] = [
    {
        createDate: '2026-06-02T08:00:00Z',
        customerAccountCode: '1000000000',
        customerId: 'c0000000-0000-4000-8000-000000000000',
        customerName: 'Mehmet',
        customerSurname: 'Yılmaz',
        date: '2026-06-02T08:00:00Z',
        defaultResponse: 'Geri bildirimin için teşekkürler.',
        feedbackStatus: 0,
        id: 'f1000000-0000-4000-8000-000000000001',
        message: 'Uygulamada para yatırma ekranı açılmıyor.',
        phone: '5551110001',
        status: 0,
        title: 'Para yatırma sorunu',
    },
    {
        createDate: '2026-06-03T09:30:00Z',
        customerAccountCode: '1000000001',
        customerId: 'c0000000-0000-4000-8000-000000000001',
        customerName: 'Zeynep',
        customerSurname: 'Kaya',
        date: '2026-06-03T09:30:00Z',
        defaultResponse: 'Geri bildirimin için teşekkürler.',
        feedbackStatus: 1,
        id: 'f1000000-0000-4000-8000-000000000002',
        message: 'Karanlık mod için teşekkürler.',
        phone: '5551110002',
        response: 'Beğenmene sevindik.',
        status: 0,
        title: 'Karanlık mod',
    },
]

export const callRequests: EmployeeGetCallRequestByIdViewModel[] = [
    {
        callCount: 0,
        callRequestStatus: 0,
        createDate: '2026-06-04T10:00:00Z',
        customerId: 'c0000000-0000-4000-8000-000000000002',
        id: 'a1000000-0000-4000-8000-000000000001',
        name: 'Can',
        phone: '5552220001',
        status: 0,
        surname: 'Aydın',
        userId: 'd0000000-0000-4000-8000-000000000002',
    },
    {
        callCount: 2,
        callRequestStatus: 3,
        createDate: '2026-06-05T11:00:00Z',
        customerId: 'c0000000-0000-4000-8000-000000000003',
        id: 'a1000000-0000-4000-8000-000000000002',
        name: 'Elif',
        phone: '5552220002',
        status: 0,
        surname: 'Çelik',
        userId: 'd0000000-0000-4000-8000-000000000003',
    },
]

export const vposApplies: EmployeeGetVposApplyByIdViewModel[] = [
    {
        address: 'Bağdat Caddesi 12, Kadıköy, İstanbul',
        averageSales: '350',
        balanceTransferDay: 1,
        companyIndustry: 'Kafe',
        companyName: 'Kahve Dünyası Ltd.',
        createDate: '2026-06-06T12:00:00Z',
        dailySalesVolume: '120',
        email: 'merve.kaya@kahvedunyasi.example',
        fullName: 'Merve Kaya',
        id: 'b2000000-0000-4000-8000-000000000001',
        isUsingVpos: false,
        minMaxProductPrice: '50-900',
        monthlySalesVolume: '3600',
        phone: '5553330001',
        status: 0,
        taxNumber: '1234567890',
        vposRate: 1.8,
        website: 'https://kahvedunyasi.example',
    },
]

export const contacts: EmployeeGetContactByIdViewModel[] = [
    {
        createDate: '2026-06-07T13:00:00Z',
        email: 'burak@example.com',
        fullName: 'Burak Şahin',
        id: 'b3000000-0000-4000-8000-000000000001',
        message: 'Kurumsal hesap açmak istiyoruz.',
        phone: '5554440001',
        status: 0,
        subject: 'Kurumsal hesap',
    },
]
