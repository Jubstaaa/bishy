import type { EmployeeGetCustomerByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    LinkButton,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'
import { CanAccess } from '@refinedev/core'

import { t } from '@/copy'

const BLOCK_STATUSES = [
    'none',
    'multipleWrongPassword',
    'suspiciousActivity',
    'fraudulentActivity',
    'adminManualBlock',
    'inactiveAccount',
] as const

export function CustomerShow() {
    return (
        <ShowPage<EmployeeGetCustomerByIdViewModel>
            actions={({ id }) => (
                <>
                    <LinkButton to="/customers">
                        {t('backoffice.common.back')}
                    </LinkButton>
                    <CanAccess action="edit" resource="customers">
                        <LinkButton
                            to={`/customers/edit/${id}`}
                            variant="default">
                            {t('backoffice.common.edit')}
                        </LinkButton>
                    </CanAccess>
                </>
            )}
            items={customer => [
                {
                    label: t('backoffice.customers.columns.name'),
                    value: `${customer.name} ${customer.surname}`,
                },
                {
                    label: t('backoffice.customers.columns.email'),
                    value: customer.email,
                },
                {
                    label: t('backoffice.customers.columns.phone'),
                    value: `${customer.dialCode} ${customer.phone}`,
                },
                {
                    label: t('backoffice.customers.columns.accountCode'),
                    value: customer.accountCode,
                },
                {
                    label: t('backoffice.customers.show.identityNumber'),
                    value: customer.identityNumber,
                },
                {
                    label: t('backoffice.customers.show.birthday'),
                    value: formatDateTime(customer.birthday),
                },
                {
                    label: t('backoffice.customers.show.address'),
                    value: `${customer.address}, ${customer.district} / ${customer.city}`,
                },
                {
                    label: t('backoffice.customers.show.blockStatus'),
                    value: t(
                        `backoffice.customers.blockStatus.${BLOCK_STATUSES[customer.blockStatus]}`
                    ),
                },
                {
                    label: t('backoffice.customers.columns.status'),
                    value: <StatusChip status={customer.status} />,
                },
                {
                    label: t('backoffice.customers.columns.createDate'),
                    value: formatDateTime(customer.createDate),
                },
            ]}
            title={t('backoffice.customers.show.title')}
        />
    )
}
