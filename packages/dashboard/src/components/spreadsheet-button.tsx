import { useMutation } from '@tanstack/react-query'
import { Download } from 'lucide-react'

import { t } from '../copy'
import { PendingButton } from './pending-button'
import { saveBlob } from './save-blob'

export interface SpreadsheetRow {
    label: string
    value: number
}

export function SpreadsheetButton({
    fileName,
    headers,
    rows,
}: {
    fileName: string
    headers: [string, string]
    rows: SpreadsheetRow[] | undefined
}) {
    const mutation = useMutation({
        meta: { silent: true },
        mutationFn: async () => {
            const { default: writeExcelFile } =
                await import('write-excel-file/browser')
            const [labelHeader, valueHeader] = headers
            const blob = await writeExcelFile([
                [
                    { fontWeight: 'bold', type: String, value: labelHeader },
                    { fontWeight: 'bold', type: String, value: valueHeader },
                ],
                ...(rows ?? []).map(row => [
                    { type: String, value: row.label },
                    { type: Number, value: row.value },
                ]),
            ]).toBlob()
            saveBlob(blob, fileName)
        },
    })
    return (
        <div className="flex items-center gap-3">
            {mutation.isError ? (
                <p className="text-sm text-destructive" role="alert">
                    {t('dashboard.download.error')}
                </p>
            ) : null}
            <PendingButton
                disabled={!rows}
                isPending={mutation.isPending}
                onClick={() => {
                    mutation.mutate()
                }}
                variant="outline">
                {mutation.isPending ? null : (
                    <Download data-icon="inline-start" />
                )}
                {mutation.isPending
                    ? t('dashboard.download.pending')
                    : t('dashboard.download.excel')}
            </PendingButton>
        </div>
    )
}
