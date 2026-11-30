'use client'

import type { ReactElement } from 'react'

import {
    Area,
    AreaChart,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'

import type { ChartSeries } from './chartSeries'

import { ChartLegend } from './ChartLegend'
import { chartSeriesColor } from './chartSeries'
import { ChartTooltip } from './ChartTooltip'

interface TrendChartProps {
    data: Record<string, number | string>[]
    formatValue?: (value: number | string) => string
    height?: number
    series: ChartSeries[]
    xKey: string
}

const AXIS_TICK = { fontSize: 12 }

export const TrendChart = ({
    data,
    formatValue,
    height = 260,
    series,
    xKey,
}: TrendChartProps): ReactElement => (
    <div style={{ height }}>
        <ResponsiveContainer>
            <AreaChart data={data} margin={{ left: -16 }}>
                <defs>
                    {series.map(item => (
                        <linearGradient
                            id={`trend-${item.key}`}
                            key={item.key}
                            x1="0"
                            x2="0"
                            y1="0"
                            y2="1">
                            <stop
                                offset="5%"
                                stopColor={chartSeriesColor[item.color]}
                                stopOpacity={0.4}
                            />
                            <stop
                                offset="95%"
                                stopColor={chartSeriesColor[item.color]}
                                stopOpacity={0}
                            />
                        </linearGradient>
                    ))}
                </defs>
                <CartesianGrid
                    className="text-utility-neutral-100"
                    stroke="currentColor"
                    vertical={false}
                />
                <Legend content={<ChartLegend />} offset={8} position="top" />
                <XAxis
                    axisLine={false}
                    dataKey={xKey}
                    tick={AXIS_TICK}
                    tickLine={false}
                />
                <YAxis axisLine={false} tick={AXIS_TICK} tickLine={false} />
                <Tooltip
                    content={<ChartTooltip formatValue={formatValue} />}
                    cursor={{ className: 'stroke-utility-brand-600 stroke-2' }}
                />
                {series.map(item => (
                    <Area
                        dataKey={item.key}
                        fill={`url(#trend-${item.key})`}
                        isAnimationActive={false}
                        key={item.key}
                        name={item.label}
                        stroke={chartSeriesColor[item.color]}
                        strokeWidth={2}
                        type="monotone"
                    />
                ))}
            </AreaChart>
        </ResponsiveContainer>
    </div>
)
