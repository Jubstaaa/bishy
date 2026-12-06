import type { EmployeeGetCustomerByIdViewModel } from '@bishy/api'

import {
    employeeCallStartCall,
    employeeUserFortuneWheelCreateSpinTyrAgain,
} from '@bishy/api'
import { LinkButton, PageHeader, StateMessage, TabNav } from '@bishy/dashboard'
import { CanAccess, useOne } from '@refinedev/core'
import { Outlet, useParams } from 'react-router'

import { t } from '@/copy'
import { CustomerAction } from '@/pages/customers/customer-action'

const TABS = [
    ['accounts', 'accounts', 'accounts'],
    ['bank-accounts', 'bankAccounts', 'customerBankAccounts'],
    ['cards', 'cards', 'customerCards'],
    ['wheel', 'wheel', 'customerWheelSpins'],
    ['feedbacks', 'feedbacks', 'feedbacks'],
    ['notes', 'notes', 'userNotes'],
    ['purchases', 'purchaseHistories', 'customerPurchaseHistories'],
    ['sms', 'sms', 'customerSms'],
    ['notifications', 'notifications', 'customerNotifications'],
    ['logins', 'authorizationAttempts', 'customerAuthorizationAttempts'],
    ['reference-codes', 'referenceCodes', 'referenceCodes'],
] as const

export function CustomerLayout() {
    const { id = '' } = useParams()
    const { query } = useOne<EmployeeGetCustomerByIdViewModel>({
        id,
        resource: 'customers',
    })
    const customer = query.data?.data
    if (query.isError)
        return (
            <StateMessage
                error={query.error}
                isError
                onRetry={() => {
                    void query.refetch()
                }}
            />
        )
    if (!customer)
        return (
            <div aria-busy="true">
                <PageHeader title={t('backoffice.customers.show.title')} />
            </div>
        )
    return (
        <div className="flex flex-col gap-6">
            <PageHeader
                actions={
                    <>
                        <LinkButton to="/customers">
                            {t('dashboard.record.back')}
                        </LinkButton>
                        <CanAccess action="edit" resource="customers">
                            <LinkButton to={`/customers/edit/${id}`}>
                                {t('dashboard.record.edit')}
                            </LinkButton>
                        </CanAccess>
                        <CustomerAction
                            confirmation={confirmation('call')}
                            resource="customerCalls"
                            run={() =>
                                employeeCallStartCall({
                                    query: { userId: customer.userId },
                                    throwOnError: true,
                                })
                            }
                            success={t(
                                'backoffice.customers.actions.callStarted'
                            )}>
                            {t('backoffice.customers.actions.call')}
                        </CustomerAction>
                        <CustomerAction
                            confirmation={confirmation('wheel')}
                            resource="customerWheelSpins"
                            run={() =>
                                employeeUserFortuneWheelCreateSpinTyrAgain({
                                    path: { userid: customer.userId },
                                    throwOnError: true,
                                })
                            }
                            success={t(
                                'backoffice.customers.actions.wheelAdded'
                            )}>
                            {t('backoffice.customers.actions.wheel')}
                        </CustomerAction>
                        <CanAccess action="create" resource="customerSms">
                            <LinkButton to={`/customers/show/${id}/sms/create`}>
                                {t('backoffice.customers.actions.sendSms')}
                            </LinkButton>
                        </CanAccess>
                        <CanAccess
                            action="create"
                            resource="customerNotifications">
                            <LinkButton
                                to={`/customers/show/${id}/notifications/create`}>
                                {t(
                                    'backoffice.customers.actions.sendNotification'
                                )}
                            </LinkButton>
                        </CanAccess>
                    </>
                }
                title={`${customer.name} ${customer.surname} | ${customer.accountCode}`}
            />
            <TabNav
                items={tabs(id)}
                label={t('backoffice.customers.show.tabsLabel')}
            />
            <Outlet context={customer} />
        </div>
    )
}

function confirmation(action: 'call' | 'wheel') {
    return {
        confirmLabel: t(`backoffice.customers.actions.${action}ConfirmLabel`),
        description: t(
            `backoffice.customers.actions.${action}ConfirmDescription`
        ),
        title: t(`backoffice.customers.actions.${action}ConfirmTitle`),
    }
}

function tabs(id: string) {
    const base = `/customers/show/${id}`
    return [
        { end: true, label: t('backoffice.customers.tabs.general'), to: base },
        {
            label: t('backoffice.customers.tabs.permissions'),
            to: `${base}/permissions`,
        },
        ...TABS.map(([path, label, resource]) => ({
            label: t(`backoffice.customers.tabs.${label}`),
            resource,
            to: `${base}/${path}`,
        })),
    ]
}
