import { useInvalidate } from '@refinedev/core'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '../copy'
import { apiErrorMessage } from '../form/api-error-message'
import { notify } from '../notify'
import { readSpreadsheet, type SpreadsheetPreview } from './read-spreadsheet'

interface Picked {
    file: File
    preview: SpreadsheetPreview
}

export function useExcelImport({
    columns,
    onImport,
    resource,
}: {
    columns: readonly string[]
    onImport: (file: File) => Promise<unknown>
    resource: string
}) {
    const [open, setOpen] = useState(false)
    const [picked, setPicked] = useState<Picked>()
    const invalidate = useInvalidate()
    const read = useMutation({
        meta: { silent: true },
        mutationFn: async (file: File) => ({
            file,
            preview: await readSpreadsheet(file, columns),
        }),
        onSuccess: setPicked,
    })
    const setOpenAndReset = (next: boolean) => {
        setOpen(next)
        if (next) return
        setPicked(undefined)
        read.reset()
    }
    const upload = useMutation({
        meta: { silent: true },
        mutationFn: onImport,
        onError: error => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: async () => {
            notify({
                message: t('dashboard.excel.imported', {
                    count: String(picked?.preview.total ?? 0),
                }),
                type: 'success',
            })
            setOpenAndReset(false)
            await invalidate({ invalidates: ['list'], resource })
        },
    })
    const preview = picked?.preview
    return {
        fileName: picked?.file.name,
        isPending: upload.isPending,
        open,
        pick: read.mutate,
        preview,
        readFailed: read.isError,
        ready: preview?.missing.length === 0 && preview.total > 0,
        setOpen: setOpenAndReset,
        submit: () => {
            if (picked) upload.mutate(picked.file)
        },
    }
}
