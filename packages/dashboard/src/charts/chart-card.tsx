import type { ReactNode } from 'react'

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@bishy/ui/components/card'
import { Skeleton } from '@bishy/ui/components/skeleton'

import type { ChartDatum, ChartSource } from './chart-data'

import { StateMessage } from '../components/state-message'
import { t } from '../copy'
import { hasValues } from './chart-data'

export interface ChartCardProps extends ChartSource {
    children: (data: ChartDatum[]) => ReactNode
    description?: string
    format: (value: number) => string
    title: string
}

export function ChartCard({
    children,
    data,
    description,
    error,
    format,
    isError,
    onRetry,
    title,
}: ChartCardProps) {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>
                    <h2>{title}</h2>
                </CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div aria-busy={!data && !isError}>
                    {isError ? (
                        <StateMessage error={error} isError onRetry={onRetry} />
                    ) : !data ? (
                        <Skeleton className="h-56 w-full rounded-lg" />
                    ) : !hasValues(data) ? (
                        <StateMessage
                            empty={{
                                hint: t('dashboard.chart.emptyHint'),
                                title: t('dashboard.chart.empty'),
                            }}
                            isError={false}
                            onRetry={onRetry}
                        />
                    ) : (
                        <>
                            {children(data)}
                            <ul className="sr-only">
                                {data.map(({ key, label, value }) => (
                                    <li key={key}>
                                        {label}: {format(value)}
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
