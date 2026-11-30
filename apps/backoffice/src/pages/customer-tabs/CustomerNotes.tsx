import { UserNotes } from '@/pages/customer-tabs/UserNotes'
import { useCustomer } from '@/pages/customers/useCustomer'

export function CustomerNotes() {
    const { id, userId } = useCustomer()
    return (
        <UserNotes
            createPath={`/customers/show/${id}/notes/create`}
            userId={userId}
        />
    )
}
