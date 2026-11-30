import { Card, CardContent } from '@bishy/ui/components/card'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useBack } from '@refinedev/core'
import { type ReactNode, type SubmitEvent, useRef } from 'react'

import { PageHeader } from '../components/PageHeader'
import { FormActions, type SubmitConfirmation } from './FormActions'

export function FormPage({
    children,
    confirmation,
    isLoading,
    isPending,
    onSubmit,
    title,
}: {
    children: ReactNode
    confirmation?: SubmitConfirmation
    isLoading: boolean
    isPending: boolean
    onSubmit: (event: SubmitEvent<HTMLFormElement>) => Promise<unknown>
    title?: string
}) {
    const back = useBack()
    const form = useRef<HTMLFormElement>(null)
    return (
        <div className="flex max-w-xl flex-col gap-6">
            {title ? <PageHeader title={title} /> : null}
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
                            }}
                            ref={form}>
                            {children}
                            <FormActions
                                confirmation={confirmation}
                                isPending={isPending}
                                onCancel={back}
                                onConfirmedSubmit={() => {
                                    form.current?.requestSubmit()
                                }}
                            />
                        </form>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
