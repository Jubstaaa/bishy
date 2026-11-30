import { Card } from '@heroui/react'

export function KpiCard({
    hint,
    label,
    value,
}: {
    hint?: string
    label: string
    value: string
}) {
    return (
        <Card>
            <Card.Content className="flex flex-col gap-1">
                <p className="text-sm text-muted">{label}</p>
                <p className="text-2xl font-semibold tabular-nums">{value}</p>
                {hint ? <p className="text-xs text-muted">{hint}</p> : null}
            </Card.Content>
        </Card>
    )
}
