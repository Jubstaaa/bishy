import type { ReactNode, SubmitEvent } from 'react'

import { Alert, Skeleton } from '@heroui/react'
import { useBack } from '@refinedev/core'

import { PageHeader } from '../components/PageHeader'
import { FormActions } from './FormActions'

export function FormPage({
    children,
    errorMessage,
    isLoading,
    isPending,
    onSubmit,
    title,
}: {
    children: ReactNode
    errorMessage?: string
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
                <form
                    className="flex flex-col gap-4"
                    noValidate
                    onSubmit={event => {
                        onSubmit(event).catch(() => undefined)
                    }}>
                    {errorMessage ? (
                        <Alert status="danger">
                            <Alert.Content>
                                <Alert.Description>
                                    {errorMessage}
                                </Alert.Description>
                            </Alert.Content>
                        </Alert>
                    ) : null}
                    {children}
                    <FormActions isPending={isPending} onCancel={back} />
                </form>
            )}
        </div>
    )
}
