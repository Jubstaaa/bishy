import type {
    EmployeeGetCustomerEventReportsViewModel,
    EmployeeGetCustomerReportsViewModel,
} from '@bishy/api'

import { customers } from './fixtures'

export const XLSX_TYPE =
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

export const customerReports: EmployeeGetCustomerReportsViewModel[] =
    customers.map((customer, index) => ({
        accountCode: customer.accountCode,
        createDate: customer.createDate,
        email: customer.email,
        hasCard: index % 2 === 0,
        hasSmsPermission: index % 3 !== 0,
        id: customer.id,
        identityNumber: customer.identityNumber,
        imageUrl: customer.imageUrl,
        name: customer.name,
        operationSystem: index % 2 === 0 ? 'IOS' : 'Android',
        phone: customer.phone,
        status: customer.status,
        surname: customer.surname,
        userId: customer.userId,
    }))

export const customerEventReports: EmployeeGetCustomerEventReportsViewModel[] =
    [
        {
            accountCode: '1000000001',
            date: '2026-06-10T09:00:00Z',
            entityData: {
                amount: 150,
                channelType: 4,
                description: 'Arkadaşa transfer',
                receiverName: 'Zeynep',
                senderName: 'Mehmet',
                type: 6,
            },
            type: 1,
        },
        {
            accountCode: '1000000002',
            date: '2026-06-11T09:00:00Z',
            entityData: {
                accountCode: '1000000002',
                deliveryStatus: 6,
                name: 'Zeynep',
                productName: 'Hediye kartı',
                surname: 'Kaya',
            },
            type: 5,
        },
        {
            accountCode: '1000000003',
            date: '2026-06-12T09:00:00Z',
            entityData: { name: 'Can', point: 40, surname: 'Aydın' },
            type: 4,
        },
    ]
