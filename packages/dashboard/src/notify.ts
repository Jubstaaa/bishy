import { toast } from '@heroui/react'

export function notify({
    description,
    message,
    type,
}: {
    description?: string | undefined
    message: string
    type: 'error' | 'progress' | 'success'
}): void {
    const options = description ? { description } : {}
    if (type === 'error') toast.danger(message, options)
    else if (type === 'success') toast.success(message, options)
    else toast(message, options)
}
