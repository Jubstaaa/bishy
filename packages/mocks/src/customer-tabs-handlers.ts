import { http, type HttpHandler, HttpResponse } from 'msw'

import type { Guarded, Path } from './helpers'

import {
    authorizationAttempts,
    bankAccounts,
    cards,
    customerPermissionGroups,
    notificationLog,
    notificationTemplatesWithParameters,
    smsLog,
    smsTemplatesWithParameters,
    uncompletedCustomerDetail,
    uncompletedCustomers,
    userNotes,
    wheelSpins,
} from './customer-tabs-fixtures'
import { pageOf } from './helpers'

const LISTS = [
    ['/Employee/BankAccounts', bankAccounts],
    ['/Employee/Cards', cards],
    ['/Employee/UserFortuneWheels', wheelSpins],
    ['/Employee/UserNotes', userNotes],
    ['/Employee/Sms', smsLog],
    ['/Employee/Notifications', notificationLog],
    ['/Employee/Customers/AuthorizationAttempts', authorizationAttempts],
    ['/Employee/Customers/UnCompleted', uncompletedCustomers],
    ['/Employee/SmsTemplates/Parameters', smsTemplatesWithParameters],
    [
        '/Employee/NotificationTemplates/Parameters',
        notificationTemplatesWithParameters,
    ],
] as const

export function customerTabsHandlers(
    path: Path,
    guarded: Guarded
): HttpHandler[] {
    const created = (route: string) =>
        http.post(path(route), () => guarded(() => crypto.randomUUID()))
    return [
        ...LISTS.map(([route, rows]) =>
            http.get(path(route), ({ request }) =>
                guarded(() => pageOf([...rows], request))
            )
        ),
        http.get(path('/Employee/Customers/Permissions'), () =>
            guarded(() => customerPermissionGroups)
        ),
        http.get(path('/Employee/Customers/UnCompleted/:id'), () =>
            guarded(() => uncompletedCustomerDetail)
        ),
        http.delete(
            path('/Employee/UserNotes/:id'),
            () => new HttpResponse(null, { status: 204 })
        ),
        created('/Employee/UserNotes'),
        created('/Employee/Sms'),
        created('/Employee/Notifications'),
        http.post(path('/Employee/Calls/Start'), () => guarded(() => ({}))),
        http.post(
            path('/Employee/UserFortuneWheels/SpinTryAgain/:userid'),
            () => guarded(() => crypto.randomUUID())
        ),
    ]
}
