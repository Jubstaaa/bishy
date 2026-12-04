import { t } from '../copy'
import { type DescriptionItem, DescriptionList } from './description-list'
import { ModalDialog } from './modal-dialog'

export interface RecordDialogContent {
    items: DescriptionItem[]
    title: string
}

export function RecordDialog({
    content,
    onClose,
}: {
    content: RecordDialogContent | undefined
    onClose: () => void
}) {
    return (
        <ModalDialog
            className="sm:max-w-2xl"
            description={t('dashboard.record.details')}
            descriptionHidden
            onOpenChange={open => {
                if (!open) onClose()
            }}
            open={content !== undefined}
            title={content?.title ?? ''}>
            <DescriptionList items={content?.items ?? []} />
        </ModalDialog>
    )
}
