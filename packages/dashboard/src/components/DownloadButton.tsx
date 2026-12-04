import { useMutation } from '@tanstack/react-query'
import { Download01 } from '@untitledui/icons'

import type { DownloadOperation } from '../refine/resources'

import { t } from '../copy'
import { PendingButton } from './PendingButton'
import { saveBlob } from './saveBlob'

export function DownloadButton({
    download: { call, fileName },
    label = t('dashboard.download.excel'),
    query,
}: {
    download: DownloadOperation
    label?: string
    query: Record<string, boolean | number | string>
}) {
    const mutation = useMutation({
        meta: { silent: true },
        mutationFn: async () => {
            const { data } = await call({
                parseAs: 'blob',
                query: query as never,
                throwOnError: true,
            })
            if (!(data instanceof Blob)) throw new TypeError(fileName)
            saveBlob(data, fileName)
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
                isPending={mutation.isPending}
                onClick={() => {
                    mutation.mutate()
                }}
                variant="outline">
                {mutation.isPending ? null : (
                    <Download01 data-icon="inline-start" />
                )}
                {mutation.isPending ? t('dashboard.download.pending') : label}
            </PendingButton>
        </div>
    )
}
