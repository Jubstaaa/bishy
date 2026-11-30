import type { ReactNode, SubmitEvent } from 'react'

import { Card, CardContent } from '@bishy/ui/components/card'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useBack } from '@refinedev/core'

import { PageHeader } from '../components/PageHeader'
import { FormActions } from './FormActions'

export function FormPage({
    children,
    isLoading,
    isPending,
    onSubmit,
    title,
}: {
    children: ReactNode
    isLoading: boolean
    isPending: boolean
    onSubmit: (event: SubmitEvent<HTMLFormElement>) => Promise<unknown>
    title: string
}) {
    const back = useBack()
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageHeader title={title} />
            {isLoading ? (
                <Skeleton aria-busy="true" className="h-64 w-full rounded-xl" />
            ) : (
                <Card>
                    <CardContent>
                        <form
                            className="flex flex-col gap-5"
                            noValidate
                            onSubmit={event => {
                                onSubmit(event).catch(() => undefined)
                            }}>
                            {children}
                            <FormActions
                                isPending={isPending}
                                onCancel={back}
                            />
                        </form>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
