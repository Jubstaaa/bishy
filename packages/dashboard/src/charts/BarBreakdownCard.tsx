import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from '@bishy/ui/components/chart'
import { Bar, BarChart, XAxis, YAxis } from 'recharts'

import { ChartCard, type ChartCardProps } from './ChartCard'
import { toChartConfig, withFill } from './chartData'

const ROW_HEIGHT = 36
const LABEL_WIDTH = 120

export function BarBreakdownCard(props: Omit<ChartCardProps, 'children'>) {
    const { format } = props
    return (
        <ChartCard {...props}>
            {data => (
                <ChartContainer
                    className="w-full"
                    config={toChartConfig(data)}
                    style={{ height: data.length * ROW_HEIGHT + 16 }}>
                    <BarChart
                        accessibilityLayer
                        data={withFill(data)}
                        layout="vertical"
                        margin={{ left: 0, right: 8 }}>
                        <YAxis
                            axisLine={false}
                            dataKey="label"
                            tickLine={false}
                            type="category"
                            width={LABEL_WIDTH}
                        />
                        <XAxis hide type="number" />
                        <ChartTooltip
                            content={
                                <ChartTooltipContent
                                    formatter={value => format(Number(value))}
                                    hideLabel
                                />
                            }
                            cursor={false}
                        />
                        <Bar dataKey="value" radius={4} />
                    </BarChart>
                </ChartContainer>
            )}
        </ChartCard>
    )
}
