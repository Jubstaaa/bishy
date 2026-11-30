import { Button } from '@bishy/ui/components/button'

import { PendingButton } from '../components/PendingButton'
import { t } from '../copy'

export function FormActions({
    isPending,
    onCancel,
}: {
    isPending: boolean
    onCancel: () => void
}) {
    return (
        <div className="flex gap-2 pt-2">
            <PendingButton isPending={isPending} type="submit">
                {t(isPending ? 'dashboard.form.saving' : 'dashboard.form.save')}
            </PendingButton>
            <Button onClick={onCancel} type="button" variant="ghost">
                {t('dashboard.form.cancel')}
            </Button>
        </div>
    )
}
