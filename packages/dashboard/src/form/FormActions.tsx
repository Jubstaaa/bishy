import { Button } from '@bishy/ui/kit'

import { ConfirmDialog } from '../components/ConfirmDialog'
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
        <div className="flex gap-3 pt-2 max-sm:sticky max-sm:bottom-0 max-sm:-mx-5 max-sm:-mb-5 max-sm:border-t max-sm:border-ui-secondary max-sm:bg-ui-primary max-sm:px-5 max-sm:py-3">
            {confirmation ? (
                <ConfirmDialog {...confirmation} onConfirm={onConfirmedSubmit}>
                    <Button isLoading={isPending} size="md" type="button">
                        {label}
                    </Button>
                </ConfirmDialog>
            ) : (
                <Button isLoading={isPending} size="md" type="submit">
                    {label}
                </Button>
            )}
            <Button
                color="secondary"
                onClick={onCancel}
                size="md"
                type="button">
                {t('dashboard.form.cancel')}
            </Button>
        </div>
    )
}
