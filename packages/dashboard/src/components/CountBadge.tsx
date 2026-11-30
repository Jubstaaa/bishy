import { Badge } from '@bishy/ui/kit'

export function CountBadge({
    count,
    label,
}: {
    count: number | undefined
    label: string
}) {
    if (!count) return null
    return (
        <span aria-label={label} className="ml-auto" role="img">
            <Badge color="brand" size="sm" type="pill-color">
                {count}
            </Badge>
        </span>
    )
}
