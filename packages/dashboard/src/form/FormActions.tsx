import { Button } from '@heroui/react'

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
            <Button isPending={isPending} type="submit">
                {t(isPending ? 'dashboard.form.saving' : 'dashboard.form.save')}
            </Button>
            <Button onPress={onCancel} variant="tertiary">
                {t('dashboard.form.cancel')}
            </Button>
        </div>
    )
}
