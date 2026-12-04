import { UserNoteCreate } from '@/pages/customer-tabs/user-note-create'
import { useCustomer } from '@/pages/customers/use-customer'

export function CustomerNoteCreate() {
    const { id, userId } = useCustomer()
    return (
        <UserNoteCreate
            listPath={`/customers/show/${id}/notes`}
            userId={userId}
        />
    )
}
