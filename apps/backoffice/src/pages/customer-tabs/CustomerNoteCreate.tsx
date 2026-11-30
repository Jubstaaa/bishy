import { UserNoteCreate } from '@/pages/customer-tabs/UserNoteCreate'
import { useCustomer } from '@/pages/customers/useCustomer'

export function CustomerNoteCreate() {
    const { id, userId } = useCustomer()
    return (
        <UserNoteCreate
            listPath={`/customers/show/${id}/notes`}
            userId={userId}
        />
    )
}
