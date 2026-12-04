import { Badge } from '@bishy/ui/components/badge'

export function CountBadge({
    count,
    label,
}: {
    count: number | undefined
    label: string
}) {
    if (!count) return null
    return (
        <Badge aria-label={label} className="ml-auto" role="img" variant="info">
            {count}
        </Badge>
    )
}
