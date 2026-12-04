import { employeeCustomerGetPermissionsOptions } from '@bishy/api'
import { StateMessage } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { useCustomer } from '@/pages/customers/use-customer'

export function CustomerPermissions() {
    const customer = useCustomer()
    const { data, isError, refetch } = useQuery(
        employeeCustomerGetPermissionsOptions()
    )
    const groups = (data ?? [])
        .map(group => ({
            ...group,
            permissions: group.permissions.filter(permission =>
                customer.permissions.includes(permission.id)
            ),
        }))
        .filter(group => group.permissions.length > 0)
    if (isError || (data && groups.length === 0))
        return (
            <StateMessage
                empty={{
                    hint: t('backoffice.customers.permissions.empty'),
                    title: t('backoffice.customers.permissions.title'),
                }}
                isError={isError}
                onRetry={() => {
                    void refetch()
                }}
            />
        )
    return (
        <div className="flex flex-col gap-4">
            {groups.map(group => (
                <section aria-label={group.name} key={group.key}>
                    <h2 className="text-sm font-medium text-muted-foreground">
                        {group.name}
                    </h2>
                    <ul className="mt-1 list-disc pl-5">
                        {group.permissions.map(permission => (
                            <li key={permission.id}>{permission.name}</li>
                        ))}
                    </ul>
                </section>
            ))}
        </div>
    )
}
