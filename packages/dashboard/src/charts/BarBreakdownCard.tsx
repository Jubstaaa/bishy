import { ChartTooltip } from '@bishy/ui/kit'
import {
    Bar,
    BarChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'

import { ChartCard, type ChartCardProps } from './ChartCard'
import { withFill } from './chartData'

const ROW_HEIGHT = 36
const LABEL_WIDTH = 120
const TICK = { fontSize: 12 }

export function BarBreakdownCard(props: Omit<ChartCardProps, 'children'>) {
    const { format } = props
    return (
        <ChartCard {...props}>
            {data => (
                <div style={{ height: data.length * ROW_HEIGHT + 16 }}>
                    <ResponsiveContainer>
                        <BarChart
                            data={withFill(data)}
                            layout="vertical"
                            margin={{ left: 0, right: 8 }}>
                            <YAxis
                                axisLine={false}
                                dataKey="label"
                                tick={TICK}
                                tickLine={false}
                                type="category"
                                width={LABEL_WIDTH}
                            />
                            <XAxis hide type="number" />
                            <Tooltip
                                content={
                                    <ChartTooltip
                                        formatValue={value =>
                                            format(Number(value))
                                        }
                                    />
                                }
                                cursor={false}
                            />
                            <Bar
                                dataKey="value"
                                isAnimationActive={false}
                                radius={4}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}
        </ChartCard>
    )
}
