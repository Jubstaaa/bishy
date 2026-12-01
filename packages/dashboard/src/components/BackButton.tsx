import { Button } from '@bishy/ui/kit'
import { useBack } from '@refinedev/core'

import { t } from '../copy'

export function BackButton() {
    const back = useBack()
    return (
        <Button color="secondary" onClick={back}>
            {t('dashboard.record.backToPrevious')}
        </Button>
    )
}
