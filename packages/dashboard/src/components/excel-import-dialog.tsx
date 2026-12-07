import { Button } from '@bishy/ui/components/button'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@bishy/ui/components/table'
import { CanAccess } from '@refinedev/core'
import { FileSpreadsheet } from 'lucide-react'

import type { SpreadsheetPreview } from './read-spreadsheet'

import { t } from '../copy'
import { FileDropZone } from './file-drop-zone'
import { ModalDialog } from './modal-dialog'
import { PendingButton } from './pending-button'
import { useExcelImport } from './use-excel-import'

const XLSX =
    '.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

export function ExcelImportDialog({
    columns,
    onImport,
    resource,
    title,
}: {
    columns: readonly string[]
    onImport: (file: File) => Promise<unknown>
    resource: string
    title: string
}) {
    const excel = useExcelImport({ columns, onImport, resource })
    return (
        <CanAccess action="create" resource={resource}>
            <ModalDialog
                className="sm:max-w-2xl"
                description={t('dashboard.excel.description', {
                    columns: columns.join(', '),
                })}
                onOpenChange={excel.setOpen}
                open={excel.open}
                title={title}
                trigger={
                    <Button variant="outline">
                        <FileSpreadsheet data-icon="inline-start" />
                        {t('dashboard.excel.trigger')}
                    </Button>
                }>
                <div className="flex flex-col gap-4">
                    <FileDropZone
                        accept={XLSX}
                        browseLabel={t('dashboard.excel.browse')}
                        dropLabel={excel.fileName ?? t('dashboard.excel.drop')}
                        hint={t('dashboard.excel.hint')}
                        inputLabel={t('dashboard.excel.input')}
                        onFile={excel.pick}
                    />
                    <PreviewMessage
                        failed={excel.readFailed}
                        preview={excel.preview}
                    />
                    {excel.ready && excel.preview ? (
                        <PreviewTable
                            columns={columns}
                            rows={excel.preview.rows}
                        />
                    ) : null}
                    <PendingButton
                        className="self-end"
                        disabled={!excel.ready}
                        isPending={excel.isPending}
                        onClick={excel.submit}>
                        {t('dashboard.excel.submit')}
                    </PendingButton>
                </div>
            </ModalDialog>
        </CanAccess>
    )
}

function Alert({ children }: { children: string }) {
    return (
        <p className="text-sm text-destructive" role="alert">
            {children}
        </p>
    )
}

function PreviewMessage({
    failed,
    preview,
}: {
    failed: boolean
    preview: SpreadsheetPreview | undefined
}) {
    if (failed) return <Alert>{t('dashboard.excel.unreadable')}</Alert>
    if (!preview) return null
    if (preview.missing.length > 0)
        return (
            <Alert>
                {t('dashboard.excel.missing', {
                    columns: preview.missing.join(', '),
                })}
            </Alert>
        )
    if (preview.total === 0) return <Alert>{t('dashboard.excel.empty')}</Alert>
    return (
        <p className="text-sm text-muted-foreground" role="status">
            {t('dashboard.excel.rows', { count: String(preview.total) })}
        </p>
    )
}

function PreviewTable({
    columns,
    rows,
}: {
    columns: readonly string[]
    rows: string[][]
}) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    {columns.map(column => (
                        <TableHead key={column}>{column}</TableHead>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>
                {rows.map((row, index) => (
                    <TableRow key={index}>
                        {row.map((cell, cellIndex) => (
                            <TableCell key={columns[cellIndex]}>
                                {cell}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
