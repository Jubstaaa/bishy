import { chartSeriesColor, type ChartSeriesColor } from '@bishy/ui/kit'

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

const SERIES: ChartSeriesColor[] = [
    'brand',
    'green',
    'orange',
    'purple',
    'pink',
]

export function hasValues(data: ChartDatum[]): boolean {
    return data.some(({ value }) => value > 0)
}

export function seriesColor(index: number): string {
    return chartSeriesColor[SERIES[index % SERIES.length] ?? 'brand']
}

export function withFill(data: ChartDatum[]) {
    return data.map((datum, index) => ({ ...datum, fill: seriesColor(index) }))
}
