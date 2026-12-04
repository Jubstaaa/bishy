import type { BaseRecord, HttpError } from '@refinedev/core'
import type { FieldValues, Resolver } from 'react-hook-form'
import type { ZodType } from 'zod'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from '@refinedev/react-hook-form'
import { useNavigate } from 'react-router'

export function useCustomerCreateForm<TValues extends FieldValues>({
    defaultValues,
    resource,
    schema,
    tab,
}: {
    defaultValues: Partial<TValues>
    resource: string
    schema: ZodType<FieldValues, FieldValues>
    tab: string
}) {
    const navigate = useNavigate()
    const form = useForm<BaseRecord, HttpError, TValues>({
        defaultValues: defaultValues as never,
        refineCoreProps: {
            action: 'create',
            onMutationSuccess: () => {
                void navigate(tab)
            },
            redirect: false,
            resource,
        },
        resolver: zodResolver(schema) as unknown as Resolver<TValues>,
    })
    return {
        control: form.control,
        isPending: form.refineCore.formLoading,
        onSubmit: form.handleSubmit(form.refineCore.onFinish),
        setValue: form.setValue,
    }
}
