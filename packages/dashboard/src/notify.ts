import { toast } from 'sonner'

export function notify({
    description,
    key,
    message,
    type,
}: {
    description?: string | undefined
    key?: string | undefined
    message: string
    type: 'error' | 'progress' | 'success'
}): void {
    const options = { description, id: key }
    if (type === 'error') toast.error(message, options)
    else if (type === 'success') toast.success(message, options)
    else toast(message, options)
}
