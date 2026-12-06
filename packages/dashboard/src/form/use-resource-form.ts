import type { BaseRecord, HttpError } from '@refinedev/core'
import type { FieldValues, Resolver } from 'react-hook-form'
import type { ZodType } from 'zod'

import { EntityStatus } from '@bishy/api'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from '@refinedev/react-hook-form'
import { z } from 'zod'

export type FormMode = 'create' | 'edit'

export function useResourceForm<TValues extends FieldValues>({
    createDefaults,
    mode,
    nestedIds,
    resource,
    schemas,
}: {
    createDefaults: Partial<TValues>
    mode: FormMode
    nestedIds?: Partial<Record<keyof TValues, string>>
    resource: string
    schemas: Record<FormMode, ZodType<FieldValues, FieldValues>>
}) {
    const form = useForm<BaseRecord, HttpError, TValues>({
        refineCoreProps: {
            queryOptions: nestedIds
                ? {
                      select: ({ data }) => ({
                          data: withNestedIds(data, nestedIds),
                      }),
                  }
                : undefined,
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

const nestedSchema = z.object({ id: z.string() })

function withNestedIds(
    record: BaseRecord,
    nestedIds: Partial<Record<PropertyKey, string>>
): BaseRecord {
    const ids = Object.entries(nestedIds).flatMap(
        ([field, key]): [string, string][] => {
            const id = key
                ? nestedSchema.safeParse(record[key]).data?.id
                : undefined
            return id ? [[field, id]] : []
        }
    )
    return { ...record, ...Object.fromEntries(ids) }
}
