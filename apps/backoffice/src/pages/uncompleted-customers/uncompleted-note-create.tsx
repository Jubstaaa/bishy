import { useParams } from 'react-router'

import { UserNoteCreate } from '@/pages/customer-tabs/user-note-create'

export function UncompletedNoteCreate() {
    const { id = '' } = useParams()
    return (
        <UserNoteCreate
            listPath={`/uncompleted-customers/show/${id}`}
            userId={id}
        />
    )
}
