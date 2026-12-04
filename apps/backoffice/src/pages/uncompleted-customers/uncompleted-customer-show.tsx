import type { EmployeeGetUnCompletedCustomerByIdViewModel } from '@bishy/api'

import { formatDateTime, RecordActions, ShowPage } from '@bishy/dashboard'
import { useParams } from 'react-router'

import { t } from '@/copy'
import { UserNotes } from '@/pages/customer-tabs/user-notes'
import { KycDetails } from '@/pages/customers/kyc-details'

export function UncompletedCustomerShow() {
    const { id = '' } = useParams()
    return (
        <ShowPage<EmployeeGetUnCompletedCustomerByIdViewModel>
            actions={() => (
                <RecordActions
                    basePath="/uncompleted-customers"
                    id={id}
                    resource="uncompletedCustomers"
                />
            )}
            items={customer => [
                {
                    label: t('backoffice.uncompleted.columns.name'),
                    value: `${customer.name} ${customer.surname}`,
                },
                {
                    label: t('backoffice.uncompleted.columns.email'),
                    value: customer.email,
                },
                {
                    label: t('backoffice.uncompleted.columns.phone'),
                    value: `${customer.dialCode} ${customer.phone}`,
                },
                {
                    label: t('backoffice.uncompleted.columns.createDate'),
                    value: formatDateTime(customer.createDate),
                },
            ]}
            title={t('backoffice.uncompleted.show.title')}>
            {customer => (
                <>
                    <KycDetails customer={customer} />
                    <section
                        aria-labelledby="uncompleted-notes"
                        className="flex flex-col gap-3">
                        <h2
                            className="text-lg font-semibold"
                            id="uncompleted-notes">
                            {t('backoffice.uncompleted.notes.title')}
                        </h2>
                        <UserNotes
                            createPath={`/uncompleted-customers/show/${id}/notes/create`}
                            userId={id}
                        />
                    </section>
                </>
            )}
        </ShowPage>
    )
}
