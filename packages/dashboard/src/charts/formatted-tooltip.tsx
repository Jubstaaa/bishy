import { ChartTooltipContent } from '@bishy/ui/components/chart'
import { z } from 'zod'

const payloadSchema = z.object({ payload: z.object({ label: z.string() }) })

export function FormattedTooltip({
    format,
}: {
    format: (value: number) => string
}) {
    return (
        <ChartTooltipContent
            formatter={(value, _name, item) => (
                <div className="flex w-full items-center justify-between gap-4">
                    <span className="text-muted-foreground">
                        {payloadSchema.safeParse(item).data?.payload.label}
                    </span>
                    <span className="font-medium tabular-nums">
                        {format(Number(value))}
                    </span>
                </div>
            )}
            hideLabel
        />
    )
}
