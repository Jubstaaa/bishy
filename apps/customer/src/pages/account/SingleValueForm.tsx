import type { ReactNode } from 'react'
import type { z } from 'zod'

import { StatusAlert } from '@bishy/dashboard'
import { PendingButton } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { type Control, useForm } from 'react-hook-form'

interface Values {
    value: string
}

export function SingleValueForm({
    onSubmit,
    renderField,
    schema,
    submitLabel,
}: {
    onSubmit: (value: string) => Promise<void>
    renderField: (control: Control<Values>) => ReactNode
    schema: z.ZodType<Values, Values>
    submitLabel: string
}) {
    const [error, setError] = useState<string>()
    const { control, formState, handleSubmit } = useForm<Values>({
        defaultValues: { value: '' },
        resolver: zodResolver(schema),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(async ({ value }) => {
                    setError(undefined)
                    try {
                        await onSubmit(value)
                    } catch (failure) {
                        setError(apiErrorMessage(failure))
                    }
                })(event)
            }}>
            {error ? <StatusAlert tone="error">{error}</StatusAlert> : null}
            {renderField(control)}
            <PendingButton
                className="self-start"
                isPending={formState.isSubmitting}
                size="lg"
                type="submit">
                {submitLabel}
            </PendingButton>
        </form>
    )
}
