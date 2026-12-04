import { ChartContainer, ChartTooltip } from '@bishy/ui/components/chart'
import { Bar, BarChart, XAxis, YAxis } from 'recharts'

import { ChartCard, type ChartCardProps } from './chart-card'
import { chartConfig, withFill } from './chart-data'
import { FormattedTooltip } from './formatted-tooltip'

const ROW_HEIGHT = 36
const LABEL_WIDTH = 120

export function BarBreakdownCard(props: Omit<ChartCardProps, 'children'>) {
    const { format } = props
    return (
        <ChartCard {...props}>
            {data => (
                <ChartContainer
                    className="aspect-auto w-full"
                    config={chartConfig(data)}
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
                            content={<FormattedTooltip format={format} />}
                            cursor={false}
                        />
                        <Bar
                            dataKey="value"
                            isAnimationActive={false}
                            radius={4}
                        />
                    </BarChart>
                </ChartContainer>
            )}
        </ChartCard>
    )
}
