import {
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    Breadcrumb as BreadcrumbRoot,
    BreadcrumbSeparator,
} from '@bishy/ui/components/breadcrumb'
import { useBreadcrumb } from '@refinedev/core'
import { Fragment } from 'react'
import { Link } from 'react-router'

import { t } from '../copy'

export function Breadcrumb() {
    const { breadcrumbs } = useBreadcrumb()
    if (breadcrumbs.length === 0) return null
    const last = breadcrumbs.length - 1
    return (
        <BreadcrumbRoot aria-label={t('dashboard.shell.breadcrumbs')}>
            <BreadcrumbList>
                {breadcrumbs.map(({ href, label }, index) => (
                    <Fragment key={`${String(index)}-${label}`}>
                        {index > 0 ? <BreadcrumbSeparator /> : null}
                        <BreadcrumbItem>
                            {href && index < last ? (
                                <BreadcrumbLink asChild>
                                    <Link to={href}>{label}</Link>
                                </BreadcrumbLink>
                            ) : (
                                <BreadcrumbPage>{label}</BreadcrumbPage>
                            )}
                        </BreadcrumbItem>
                    </Fragment>
                ))}
            </BreadcrumbList>
        </BreadcrumbRoot>
    )
}
