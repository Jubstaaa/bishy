import { useMutation } from '@tanstack/react-query'
import { Download01 } from '@untitledui/icons'

import { t } from '../copy'
import { PendingButton } from './PendingButton'
import { saveBlob } from './saveBlob'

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
                <p className="text-sm text-error-primary" role="alert">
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
                    <Download01 data-icon="inline-start" />
                )}
                {mutation.isPending
                    ? t('dashboard.download.pending')
                    : t('dashboard.download.excel')}
            </PendingButton>
        </div>
    )
}
