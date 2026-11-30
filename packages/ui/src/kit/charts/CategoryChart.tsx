'use client'

import type { ReactElement } from 'react'

import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'

import type { ChartSeries } from './chartSeries'

import { chartSeriesColor } from './chartSeries'
import { ChartTooltip } from './ChartTooltip'

interface CategoryChartProps {
    data: Record<string, number | string>[]
    formatValue?: (value: number | string) => string
    height?: number
    series: ChartSeries[]
    xKey: string
}

const AXIS_TICK = { fontSize: 12 }
const BAR_RADIUS: [number, number, number, number] = [6, 6, 0, 0]

export const CategoryChart = ({
    data,
    formatValue,
    height = 260,
    series,
    xKey,
}: CategoryChartProps): ReactElement => (
    <div style={{ height }}>
        <ResponsiveContainer>
            <BarChart data={data} margin={{ left: -16 }}>
                <CartesianGrid
                    className="text-utility-neutral-100"
                    stroke="currentColor"
                    vertical={false}
                />
                <XAxis
                    axisLine={false}
                    dataKey={xKey}
                    tick={AXIS_TICK}
                    tickLine={false}
                />
                <YAxis axisLine={false} tick={AXIS_TICK} tickLine={false} />
                <Tooltip
                    content={<ChartTooltip formatValue={formatValue} />}
                    cursor={{ className: 'fill-utility-neutral-100/50' }}
                />
                {series.map(item => (
                    <Bar
                        dataKey={item.key}
                        fill={chartSeriesColor[item.color]}
                        isAnimationActive={false}
                        key={item.key}
                        name={item.label}
                        radius={BAR_RADIUS}
                    />
                ))}
            </BarChart>
        </ResponsiveContainer>
    </div>
)
