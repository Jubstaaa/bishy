import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from '@bishy/ui/components/chart'
import { Pie, PieChart } from 'recharts'

import { ChartCard, type ChartCardProps } from './ChartCard'
import { toChartConfig, withFill } from './chartData'

export function DonutBreakdownCard(props: Omit<ChartCardProps, 'children'>) {
    const { format } = props
    return (
        <ChartCard {...props}>
            {data => (
                <ChartContainer
                    className="mx-auto h-64 w-full"
                    config={toChartConfig(data)}>
                    <PieChart accessibilityLayer>
                        <ChartTooltip
                            content={
                                <ChartTooltipContent
                                    formatter={value => format(Number(value))}
                                    hideLabel
                                    nameKey="key"
                                />
                            }
                        />
                        <Pie
                            data={withFill(data)}
                            dataKey="value"
                            innerRadius={56}
                            nameKey="key"
                            paddingAngle={2}
                            strokeWidth={0}
                        />
                        <ChartLegend
                            content={<ChartLegendContent nameKey="key" />}
                        />
                    </PieChart>
                </ChartContainer>
            )}
        </ChartCard>
    )
}
