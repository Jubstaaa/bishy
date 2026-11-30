import { Button } from '@bishy/ui/components/button'

import { ConfirmDialog } from '../components/ConfirmDialog'
import { PendingButton } from '../components/PendingButton'
import { t } from '../copy'

export interface SubmitConfirmation {
    confirmLabel: string
    description: string
    title: string
}

export function FormActions({
    confirmation,
    isPending,
    onCancel,
    onConfirmedSubmit,
}: {
    confirmation?: SubmitConfirmation | undefined
    isPending: boolean
    onCancel: () => void
    onConfirmedSubmit: () => void
}) {
    const label = t(isPending ? 'dashboard.form.saving' : 'dashboard.form.save')
    return (
        <div className="flex gap-2 pt-2">
            {confirmation ? (
                <ConfirmDialog {...confirmation} onConfirm={onConfirmedSubmit}>
                    <PendingButton isPending={isPending} type="button">
                        {label}
                    </PendingButton>
                </ConfirmDialog>
            ) : (
                <PendingButton isPending={isPending} type="submit">
                    {label}
                </PendingButton>
            )}
            <Button onClick={onCancel} type="button" variant="ghost">
                {t('dashboard.form.cancel')}
            </Button>
        </div>
    )
}
