export type ChartSeriesColor =
    'blue' | 'brand' | 'green' | 'orange' | 'pink' | 'purple'

export const chartSeriesColor: Record<ChartSeriesColor, string> = {
    blue: 'var(--color-utility-blue-600)',
    brand: 'var(--color-utility-brand-600)',
    green: 'var(--color-utility-green-500)',
    orange: 'var(--color-utility-orange-500)',
    pink: 'var(--color-utility-pink-500)',
    purple: 'var(--color-utility-purple-500)',
}

export interface ChartSeries {
    color: ChartSeriesColor
    key: string
    label: string
}
