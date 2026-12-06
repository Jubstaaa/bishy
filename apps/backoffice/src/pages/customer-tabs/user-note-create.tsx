import type { z } from 'zod'

import { UserNoteType } from '@bishy/api'
import { zEmployeeCreateUserNoteModel } from '@bishy/api/schemas'
import { FormPage, SelectFormField, TextFormField } from '@bishy/dashboard'

import { t } from '@/copy'
import { USER_NOTE_TYPES } from '@/enum-options'
import { useCustomerCreateForm } from '@/pages/customers/use-customer-create-form'

type Values = z.infer<typeof zEmployeeCreateUserNoteModel>

export function UserNoteCreate({
    listPath,
    userId,
}: {
    listPath: string
    userId: string
}) {
    const { control, isPending, onSubmit } = useCustomerCreateForm<Values>({
        defaultValues: { content: '', type: UserNoteType.NORMAL, userId },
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
