import type { EmployeeGetUnCompletedCustomerByIdViewModel } from '@bishy/api'

import { DescriptionList, formatDateTime } from '@bishy/dashboard'

import { t } from '@/copy'

const GENDERS = ['none', 'male', 'female'] as const

type Kyc = Omit<
    EmployeeGetUnCompletedCustomerByIdViewModel,
    'createDate' | 'id' | 'status' | 'updateDate'
>

export function KycDetails({ customer }: { customer: Kyc }) {
    return (
        <section aria-labelledby="kyc-title" className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold" id="kyc-title">
                {t('backoffice.customers.show.kyc')}
            </h2>
            <DescriptionList
                items={[
                    {
                        label: t('backoffice.customers.show.identityNumber'),
                        value: customer.identityNumber,
                    },
                    {
                        label: t('backoffice.customers.show.birthday'),
                        value: formatDateTime(customer.birthday),
                    },
                    {
                        label: t('backoffice.customers.show.gender'),
                        value: t(
                            `backoffice.customers.gender.${GENDERS[customer.gender]}`
                        ),
                    },
                    {
                        label: t('backoffice.customers.show.country'),
                        value: customer.country,
                    },
                    {
                        label: t('backoffice.customers.show.city'),
                        value: customer.city,
                    },
                    {
                        label: t('backoffice.customers.show.district'),
                        value: customer.district,
                    },
                    {
                        label: t('backoffice.customers.show.neighbourhood'),
                        value: customer.neighbourhood,
                    },
                    {
                        label: t('backoffice.customers.show.address'),
                        value: customer.address,
                    },
                    {
                        label: t('backoffice.customers.show.workStatus'),
                        value: optional(customer.workStatus),
                    },
                    {
                        label: t('backoffice.customers.show.profiency'),
                        value: optional(customer.profiency),
                    },
                    {
                        label: t('backoffice.customers.show.monthlyIncome'),
                        value: optional(customer.monthlyIncome),
                    },
                    {
                        label: t('backoffice.customers.show.incomeResource'),
                        value: optional(customer.incomeResource),
                    },
                    {
                        label: t('backoffice.customers.show.productType'),
                        value: optional(customer.productType),
                    },
                    {
                        label: t(
                            'backoffice.customers.show.estimatedMonthlyTransactionNumber'
                        ),
                        value: optional(
                            customer.estimatedMonthlyTransactionNumber
                        ),
                    },
                    {
                        label: t(
                            'backoffice.customers.show.estimatedMonthlyTransactionVolume'
                        ),
                        value: optional(
                            customer.estimatedMontlyTransactionVolume
                        ),
                    },
                ]}
            />
        </section>
    )
}

function optional(value: null | string | undefined) {
    return value ?? '-'
}
