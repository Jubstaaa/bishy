import { useParams } from 'react-router'

import { UserNoteCreate } from '@/pages/customer-tabs/UserNoteCreate'

export function UncompletedNoteCreate() {
    const { id = '' } = useParams()
    return (
        <UserNoteCreate
            listPath={`/uncompleted-customers/show/${id}`}
            userId={id}
        />
    )
}
