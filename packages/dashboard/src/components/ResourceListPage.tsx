import type { BaseRecord } from '@refinedev/core'
import type { ColumnDef } from '@tanstack/react-table'

import { CanAccess } from '@refinedev/core'

import { t } from '../copy'
import { useDataTable } from '../refine/useDataTable'
import { DataTable } from './DataTable'
import { LinkButton } from './LinkButton'
import { PageHeader } from './PageHeader'

export function ResourceListPage<T extends BaseRecord>({
    basePath,
    columns,
    creatable = false,
    resource,
    showable = true,
    title,
}: {
    basePath: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- TanStack Table types column arrays that mix value types with any
    columns: ColumnDef<T, any>[]
    creatable?: boolean
    resource: string
    showable?: boolean
    title: string
}) {
    const tableProps = useDataTable<T>({ columns, resource })
    return (
        <div className="flex flex-col gap-6">
            <PageHeader
                actions={
                    creatable ? (
                        <CanAccess action="create" resource={resource}>
                            <LinkButton
                                to={`${basePath}/create`}
                                variant="default">
                                {t('dashboard.record.create')}
                            </LinkButton>
                        </CanAccess>
                    ) : undefined
                }
                title={title}
            />
            <DataTable
                {...tableProps}
                label={title}
                rowHref={
                    showable
                        ? ({ id }) => `${basePath}/show/${String(id)}`
                        : undefined
                }
            />
        </div>
    )
}
