import { DescriptionList, formatDateTime, StatusChip } from '@bishy/dashboard'

import { t } from '@/copy'
import { KycDetails } from '@/pages/customers/kyc-details'
import { useCustomer } from '@/pages/customers/use-customer'

const BLOCK_STATUSES = [
    'none',
    'multipleWrongPassword',
    'suspiciousActivity',
    'fraudulentActivity',
    'adminManualBlock',
    'inactiveAccount',
] as const

export function CustomerGeneral() {
    const customer = useCustomer()
    return (
        <div className="flex flex-col gap-6">
            <DescriptionList
                items={[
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
                        label: t('backoffice.customers.show.blockStatus'),
                        value: t(
                            `backoffice.customers.blockStatus.${BLOCK_STATUSES[customer.blockStatus]}`
                        ),
                    },
                    {
                        label: t('backoffice.customers.show.isBlocked'),
                        value: t(
                            customer.isBlocked
                                ? 'backoffice.common.yes'
                                : 'backoffice.common.no'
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
            />
            <KycDetails customer={customer} />
        </div>
    )
}
