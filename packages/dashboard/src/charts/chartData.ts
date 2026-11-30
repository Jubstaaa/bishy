import type { ChartConfig } from '@bishy/ui/components/chart'

export interface ChartDatum {
    key: string
    label: string
    value: number
}

export interface ChartSource {
    data: ChartDatum[] | undefined
    isError: boolean
    onRetry: () => void
}

const SERIES_COLORS = 5

export function hasValues(data: ChartDatum[]): boolean {
    return data.some(({ value }) => value > 0)
}

function seriesColor(index: number): string {
    return `var(--chart-${String((index % SERIES_COLORS) + 1)})`
}

export function toChartConfig(data: ChartDatum[]): ChartConfig {
    return Object.fromEntries(
        data.map(({ key, label }, index) => [
            key,
            { color: seriesColor(index), label },
        ])
    )
}

export function withFill(data: ChartDatum[]) {
    return data.map((datum, index) => ({ ...datum, fill: seriesColor(index) }))
}
