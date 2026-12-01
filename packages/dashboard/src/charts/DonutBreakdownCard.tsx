import { ChartLegend, ChartTooltip } from '@bishy/ui/kit'
import { Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

import { ChartCard, type ChartCardProps } from './ChartCard'
import { withFill } from './chartData'

export function DonutBreakdownCard(props: Omit<ChartCardProps, 'children'>) {
    const { format } = props
    return (
        <ChartCard {...props}>
            {data => (
                <div className="h-64 w-full">
                    <ResponsiveContainer>
                        <PieChart>
                            <Tooltip
                                content={
                                    <ChartTooltip
                                        formatValue={value =>
                                            format(Number(value))
                                        }
                                    />
                                }
                            />
                            <Pie
                                data={withFill(data)}
                                dataKey="value"
                                innerRadius={56}
                                isAnimationActive={false}
                                nameKey="label"
                                paddingAngle={2}
                                strokeWidth={0}></Pie>
                            <Legend
                                content={
                                    <ChartLegend className="justify-center" />
                                }
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            )}
        </ChartCard>
    )
}
