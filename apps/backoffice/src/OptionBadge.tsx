import { StatusBadge } from '@bishy/dashboard'

import type { ToneOption } from '@/enumOptions'

export function OptionBadge({
    options,
    value,
}: {
    options: ToneOption[]
    value: number
}) {
    const option = options.find(item => item.value === value)
    return option ? (
        <StatusBadge tone={option.tone}>{option.label}</StatusBadge>
    ) : null
}
