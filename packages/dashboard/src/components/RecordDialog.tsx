import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@bishy/ui/components/dialog'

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
        <Dialog
            onOpenChange={open => {
                if (!open) onClose()
            }}
            open={content !== undefined}>
            <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>{content?.title}</DialogTitle>
                    <DialogDescription className="sr-only">
                        {t('dashboard.record.details')}
                    </DialogDescription>
                </DialogHeader>
                <DescriptionList items={content?.items ?? []} />
            </DialogContent>
        </Dialog>
    )
}
