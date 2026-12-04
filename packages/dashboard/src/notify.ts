import { toast } from 'sonner'

export function notify({
    action,
    description,
    key,
    message,
    type,
}: {
    action?: undefined | { label: string; onClick: () => void }
    description?: string | undefined
    key?: string | undefined
    message: string
    type: 'error' | 'progress' | 'success'
}): void {
    const options = {
        action,
        description,
        duration: action ? Number.POSITIVE_INFINITY : undefined,
        id: key,
    }
    if (type === 'error') toast.error(message, options)
    else if (type === 'success') toast.success(message, options)
    else toast(message, options)
}
