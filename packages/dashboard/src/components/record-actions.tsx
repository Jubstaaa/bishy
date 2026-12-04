import { Button } from '@bishy/ui/components/button'
import { CanAccess, useDelete, useGo } from '@refinedev/core'

import { t } from '../copy'
import { ConfirmDialog } from './confirm-dialog'
import { LinkButton } from './link-button'

export function RecordActions({
    basePath,
    deletable = false,
    editable = false,
    editLabel = t('dashboard.record.edit'),
    id,
    resource,
}: {
    basePath: string
    deletable?: boolean
    editable?: boolean
    editLabel?: string
    id: string
    resource: string
}) {
    const { mutate: remove } = useDelete()
    const go = useGo()
    return (
        <>
            <LinkButton to={basePath}>{t('dashboard.record.back')}</LinkButton>
            {editable ? (
                <CanAccess action="edit" resource={resource}>
                    <LinkButton to={`${basePath}/edit/${id}`}>
                        {editLabel}
                    </LinkButton>
                </CanAccess>
            ) : null}
            {deletable ? (
                <CanAccess action="delete" resource={resource}>
                    <ConfirmDialog
                        onConfirm={() => {
                            remove(
                                { id, resource },
                                {
                                    onSuccess: () => {
                                        go({ to: basePath, type: 'replace' })
                                    },
                                }
                            )
                        }}>
                        <Button type="button" variant="destructive">
                            {t('dashboard.record.delete')}
                        </Button>
                    </ConfirmDialog>
                </CanAccess>
            ) : null}
        </>
    )
}
