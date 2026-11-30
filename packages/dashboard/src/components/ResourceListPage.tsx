import type { BaseRecord } from '@refinedev/core'
import type { ColumnDef } from '@tanstack/react-table'

import { CanAccess } from '@refinedev/core'

import type { ListOperation } from '../refine/resources'

import { t } from '../copy'
import { tableQuery } from '../refine/tableQuery'
import { useDataTable } from '../refine/useDataTable'
import { DataTable } from './DataTable'
import { DownloadButton } from './DownloadButton'
import { LinkButton } from './LinkButton'
import { PageHeader } from './PageHeader'

export interface ListScope {
    field: string
    value: string
}

/**
 * A server-side list of one resource. `basePath` makes rows link to its show
 * page; `scope` pins one filter (the rows of one customer) and `embedded`
 * drops the page header, for a list that sits inside another page.
 */
export function ResourceListPage<T extends BaseRecord>({
    basePath,
    columns,
    creatable = false,
    embedded = false,
    filtersCollapsed = false,
    list,
    resource,
    scope,
    title,
}: {
    basePath?: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- TanStack Table types column arrays that mix value types with any
    columns: ColumnDef<T, any>[]
    creatable?: boolean
    embedded?: boolean
    filtersCollapsed?: boolean
    list?: ListOperation
    resource: string
    scope?: ListScope
    title: string
}) {
    const tableProps = useDataTable<T>({
        columns,
        resource,
        ...(scope ? { permanentFilters: [scope] } : {}),
    })
    return (
        <div className="flex flex-col gap-6">
            {embedded ? null : (
                <PageHeader
                    actions={
                        <>
                            {list?.download ? (
                                <DownloadButton
                                    download={list.download}
                                    query={tableQuery(list, tableProps.table)}
                                />
                            ) : null}
                            {creatable ? (
                                <CanAccess action="create" resource={resource}>
                                    <LinkButton
                                        to={`${basePath ?? ''}/create`}
                                        variant="default">
                                        {t('dashboard.record.create')}
                                    </LinkButton>
                                </CanAccess>
                            ) : null}
                        </>
                    }
                    title={title}
                />
            )}
            <DataTable
                {...tableProps}
                filtersCollapsed={filtersCollapsed}
                label={title}
                {...(basePath
                    ? {
                          rowHref: ({ id }: T) =>
                              `${basePath}/show/${String(id)}`,
                      }
                    : {})}
            />
        </div>
    )
}
