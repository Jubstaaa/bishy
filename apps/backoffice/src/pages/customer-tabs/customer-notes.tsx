import { UserNotes } from '@/pages/customer-tabs/user-notes'
import { useCustomer } from '@/pages/customers/use-customer'

export function CustomerNotes() {
    const { id, userId } = useCustomer()
    return (
        <UserNotes
            createPath={`/customers/show/${id}/notes/create`}
            userId={userId}
        />
    )
}
