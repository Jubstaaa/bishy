import type { z } from 'zod'

import { zEmployeeCreateUserNoteModel } from '@bishy/api/schemas'
import { FormPage, SelectFormField, TextFormField } from '@bishy/dashboard'

import { t } from '@/copy'
import { USER_NOTE_TYPES } from '@/enumOptions'
import { useCustomerCreateForm } from '@/pages/customers/useCustomerCreateForm'

type Values = z.infer<typeof zEmployeeCreateUserNoteModel>

export function UserNoteCreate({
    listPath,
    userId,
}: {
    listPath: string
    userId: string
}) {
    const { control, isPending, onSubmit } = useCustomerCreateForm<Values>({
        defaultValues: { content: '', type: 0, userId },
        resource: 'userNotes',
        schema: zEmployeeCreateUserNoteModel,
        tab: listPath,
    })
    return (
        <FormPage
            isLoading={false}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t('backoffice.customerTabs.notes.title')}>
            <TextFormField
                control={control}
                label={t('backoffice.customerTabs.notes.content')}
                multiline
                name="content"
            />
            <SelectFormField
                control={control}
                label={t('backoffice.customerTabs.notes.type')}
                name="type"
                options={USER_NOTE_TYPES}
            />
        </FormPage>
    )
}
