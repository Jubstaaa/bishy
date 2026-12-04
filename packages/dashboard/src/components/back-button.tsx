import { Button } from '@bishy/ui/components/button'
import { useBack } from '@refinedev/core'

import { t } from '../copy'

export function BackButton() {
    const back = useBack()
    return (
        <Button onClick={back} type="button" variant="outline">
            {t('dashboard.record.backToPrevious')}
        </Button>
    )
}
