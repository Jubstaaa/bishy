import type { EmployeeGetUserNotesViewModel } from '@bishy/api'

import {
    ConfirmDialog,
    formatDateTime,
    LinkButton,
    ResourceListPage,
} from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { CanAccess, useDelete } from '@refinedev/core'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { USER_NOTE_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Note = EmployeeGetUserNotesViewModel

const column = createColumnHelper<Note>()

function DeleteNote({ id }: { id: string }) {
    const { mutate: remove } = useDelete()
    return (
        <CanAccess action="delete" resource="userNotes">
            <ConfirmDialog
                onConfirm={() => {
                    remove({ id, resource: 'userNotes' })
                }}
                title={t('backoffice.customerTabs.notes.confirmDelete')}>
                <Button type="button" variant="destructive">
                    {t('dashboard.record.delete')}
                </Button>
            </ConfirmDialog>
        </CanAccess>
    )
}

const columns = [
    column.accessor('content', {
        enableSorting: false,
        header: t('backoffice.customerTabs.notes.columns.content'),
        meta: {
            filter: {
                kind: 'text',
                label: t('backoffice.customerTabs.notes.columns.content'),
            },
        },
    }),
    column.accessor('type', {
        cell: info => (
            <OptionLabel options={USER_NOTE_TYPES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.customerTabs.notes.columns.type'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.customerTabs.notes.columns.type'),
                options: USER_NOTE_TYPES,
            },
        },
    }),
    column.accessor('createdBy', {
        enableSorting: false,
        header: t('backoffice.customerTabs.notes.columns.createdBy'),
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.customerTabs.notes.columns.createDate'),
    }),
    column.display({
        cell: info => <DeleteNote id={info.row.original.id} />,
        header: t('dashboard.table.actions'),
        id: 'actions',
    }),
]

export function UserNotes({
    createPath,
    userId,
}: {
    createPath: string
    userId: string
}) {
    return (
        <div className="flex flex-col gap-4">
            <CanAccess action="create" resource="userNotes">
                <div>
                    <LinkButton to={createPath} variant="default">
                        {t('backoffice.customerTabs.notes.add')}
                    </LinkButton>
                </div>
            </CanAccess>
            <ResourceListPage<Note>
                columns={columns}
                embedded
                resource="userNotes"
                scope={{ field: 'userId', value: userId }}
                title={t('backoffice.customerTabs.notes.columns.content')}
            />
        </div>
    )
}
