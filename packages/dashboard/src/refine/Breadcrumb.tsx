import { Breadcrumbs } from '@bishy/ui/kit'
import { useBreadcrumb } from '@refinedev/core'

import { t } from '../copy'

export function Breadcrumb() {
    const { breadcrumbs } = useBreadcrumb()
    if (breadcrumbs.length === 0) return null
    const last = breadcrumbs.length - 1
    return (
        <Breadcrumbs
            aria-label={t('dashboard.shell.breadcrumbs')}
            items={breadcrumbs.map(({ href, label }, index) => ({
                id: `${index}-${label}`,
                label,
                ...(href && index < last ? { href } : {}),
            }))}
        />
    )
}
