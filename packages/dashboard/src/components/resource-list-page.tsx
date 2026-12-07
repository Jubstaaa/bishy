import type { BaseRecord } from '@refinedev/core'
import type { ColumnDef } from '@tanstack/react-table'
import type { ReactNode } from 'react'

import { CanAccess } from '@refinedev/core'
import { useState } from 'react'

import type { ListOperation } from '../refine/resources'

import { t } from '../copy'
import { tableQuery } from '../refine/table-query'
import { useDataTable } from '../refine/use-data-table'
import { DataTable } from './data-table'
import { DownloadButton } from './download-button'
import { LinkButton } from './link-button'
import { PageHeader } from './page-header'
import { RecordDialog, type RecordDialogContent } from './record-dialog'

export interface ListScope {
    field: string
    value: string
}

export function ResourceListPage<T extends BaseRecord>({
    actions,
    basePath,
    columns,
    creatable = false,
    embedded = false,
    filtersCollapsed = false,
    list,
    resource,
    rowDialog,
    scope,
    title,
}: {
    actions?: ReactNode
    basePath?: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- TanStack Table types column arrays that mix value types with any
    columns: ColumnDef<T, any>[]
    creatable?: boolean
    embedded?: boolean
    filtersCollapsed?: boolean
    list?: ListOperation
    resource: string
    rowDialog?: (row: T) => RecordDialogContent
    scope?: ListScope
    title: string
}) {
    const [selected, setSelected] = useState<RecordDialogContent>()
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
                            {actions}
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
                {...(rowDialog
                    ? {
                          onRowSelect: (row: T) => {
                              setSelected(rowDialog(row))
                          },
                      }
                    : {})}
            />
            <RecordDialog
                content={selected}
                onClose={() => {
                    setSelected(undefined)
                }}
            />
        </div>
    )
}
