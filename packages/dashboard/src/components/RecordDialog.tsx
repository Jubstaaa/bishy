import { Dialog, Modal, ModalOverlay } from '@bishy/ui/kit'

import { t } from '../copy'
import { type DescriptionItem, DescriptionList } from './DescriptionList'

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
        <ModalOverlay
            isDismissable
            isOpen={content !== undefined}
            onOpenChange={open => {
                if (!open) onClose()
            }}>
            <Modal className="max-w-2xl">
                <Dialog aria-label={content?.title}>
                    <div className="flex flex-col gap-4 p-6">
                        <div className="flex flex-col gap-1">
                            <h2 className="text-lg font-semibold text-ui-primary">
                                {content?.title}
                            </h2>
                            <p className="sr-only">
                                {t('dashboard.record.details')}
                            </p>
                        </div>
                        <DescriptionList items={content?.items ?? []} />
                    </div>
                </Dialog>
            </Modal>
        </ModalOverlay>
    )
}
