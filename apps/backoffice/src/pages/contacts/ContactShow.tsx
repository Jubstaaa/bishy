import type { EmployeeGetContactByIdViewModel } from '@bishy/api'

import { formatDateTime, RecordActions, ShowPage } from '@bishy/dashboard'

import { t } from '@/copy'

export function ContactShow() {
    return (
        <ShowPage<EmployeeGetContactByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/contacts"
                    id={id}
                    resource="contacts"
                />
            )}
            items={contact => [
                {
                    label: t('backoffice.contacts.columns.name'),
                    value: contact.fullName,
                },
                {
                    label: t('backoffice.contacts.columns.email'),
                    value: contact.email,
                },
                {
                    label: t('backoffice.contacts.columns.phone'),
                    value: contact.phone,
                },
                {
                    label: t('backoffice.contacts.columns.subject'),
                    value: contact.subject,
                },
                {
                    label: t('backoffice.contacts.columns.message'),
                    value: contact.message,
                },
                {
                    label: t('backoffice.contacts.columns.createDate'),
                    value: formatDateTime(contact.createDate),
                },
            ]}
            title={t('backoffice.contacts.show.title')}
        />
    )
}
