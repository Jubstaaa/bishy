import type {
    CommonGetNotificationRequestsViewModel,
    EmployeeGetLogByIdViewModel,
} from '@bishy/api'

import { EntityStatus, LogType, TokenType, UserType } from '@bishy/api'

import { customers } from './fixtures'

const request = {
    deviceName: 'iPhone 15',
    ipAddress: '203.0.113.7',
    operatingSystem: 'iOS 19',
    platformType: 0,
    tokenType: TokenType.ACCESS,
    userAgent: 'Bishy/3.4 (iOS)',
    userId: customers[0]?.id,
    userType: UserType.CUSTOMER,
} as const

export const logRows: EmployeeGetLogByIdViewModel[] = [
    {
        ...request,
        body: '{"amount":250}',
        date: '2026-04-02T10:15:00Z',
        elapsedMilliseconds: 182,
        id: '9d000000-0000-4000-8000-000000000001',
        logType: LogType.INFO,
        method: 'POST',
        path: '/Customer/Transfers',
        query: null,
        requestId: 'req-0001',
        response: '{"id":"t-1"}',
        statusCode: 200,
    },
    {
        ...request,
        body: '{}',
        date: '2026-04-02T10:20:00Z',
        elapsedMilliseconds: 41,
        id: '9d000000-0000-4000-8000-000000000002',
        logType: LogType.ERROR,
        method: 'GET',
        path: '/Customer/Accounts',
        query: '?currency=TRY',
        requestId: 'req-0002',
        response: '{"error":"Unknown"}',
        statusCode: 500,
    },
]

export const notificationRequestRows: CommonGetNotificationRequestsViewModel[] =
    [
        {
            createDate: '2026-04-03T08:00:00Z',
            id: '9e000000-0000-4000-8000-000000000001',
            imageUrl: {},
            name: 'Ayşe',
            requestedProduct: 'Altın hesabı',
            status: EntityStatus.ACTIVE,
            surname: 'Yılmaz',
        },
    ]
