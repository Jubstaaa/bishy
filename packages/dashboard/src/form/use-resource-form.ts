import type { BaseRecord, HttpError } from '@refinedev/core'
import type { FieldValues, Resolver } from 'react-hook-form'
import type { ZodType } from 'zod'

import { EntityStatus } from '@bishy/api'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from '@refinedev/react-hook-form'

export type FormMode = 'create' | 'edit'

export function useResourceForm<TValues extends FieldValues>({
    createDefaults,
    mode,
    resource,
    schemas,
}: {
    createDefaults: Partial<TValues>
    mode: FormMode
    resource: string
    schemas: Record<FormMode, ZodType<FieldValues, FieldValues>>
}) {
    const form = useForm<BaseRecord, HttpError, TValues>({
        refineCoreProps: {
            redirect: mode === 'create' ? 'list' : 'show',
            resource,
        },
        resolver: zodResolver(schemas[mode]) as unknown as Resolver<TValues>,
        ...(mode === 'create'
            ? {
                  defaultValues: {
                      status: EntityStatus.ACTIVE,
                      ...createDefaults,
                  } as never,
              }
            : {}),
    })
    return {
        control: form.control,
        isLoading: form.refineCore.query?.isLoading ?? false,
        isPending: form.refineCore.formLoading,
        onSubmit: form.handleSubmit(form.refineCore.onFinish),
    }
}
