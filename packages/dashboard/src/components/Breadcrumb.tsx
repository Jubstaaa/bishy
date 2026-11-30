import { Breadcrumbs } from '@heroui/react'
import { useBreadcrumb } from '@refinedev/core'

import { t } from '../copy'

export function Breadcrumb() {
    const { breadcrumbs } = useBreadcrumb()
    if (breadcrumbs.length < 2) return null
    return (
        <Breadcrumbs aria-label={t('dashboard.shell.breadcrumbs')}>
            {breadcrumbs.map(({ href, label }) => (
                <Breadcrumbs.Item key={label} {...(href ? { href } : {})}>
                    {label}
                </Breadcrumbs.Item>
            ))}
        </Breadcrumbs>
    )
}
