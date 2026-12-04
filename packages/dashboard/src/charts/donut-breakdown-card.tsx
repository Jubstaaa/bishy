import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
} from '@bishy/ui/components/chart'
import { Pie, PieChart } from 'recharts'

import { ChartCard, type ChartCardProps } from './chart-card'
import { chartConfig, withFill } from './chart-data'
import { FormattedTooltip } from './formatted-tooltip'

export function DonutBreakdownCard(props: Omit<ChartCardProps, 'children'>) {
    const { format } = props
    return (
        <ChartCard {...props}>
            {data => (
                <ChartContainer
                    className="aspect-auto h-64 w-full"
                    config={chartConfig(data)}>
                    <PieChart>
                        <ChartTooltip
                            content={<FormattedTooltip format={format} />}
                        />
                        <Pie
                            data={withFill(data)}
                            dataKey="value"
                            innerRadius={56}
                            isAnimationActive={false}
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
