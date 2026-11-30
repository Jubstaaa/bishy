import type { EmployeeGetCustomerReportsViewModel } from '@bishy/api'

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
