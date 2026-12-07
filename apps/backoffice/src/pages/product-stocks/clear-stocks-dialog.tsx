import type { z } from 'zod'

import { employeeProductStockDeleteProductStockEmployeeProductStocksProduct } from '@bishy/api'
import { zEmployeeProductStockDeleteProductStockEmployeeProductStocksProductQuery } from '@bishy/api/schemas'
import {
    ModalDialog,
    notify,
    PendingButton,
    SelectFormField,
    TextFormField,
} from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { CanAccess, useInvalidate } from '@refinedev/core'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import { t } from '@/copy'
import { useProductOptions } from '@/pages/product-stocks/use-product-options'

const schema =
    zEmployeeProductStockDeleteProductStockEmployeeProductStocksProductQuery.refine(
        ({ CodeQuery, ProductId }) => Boolean(ProductId ?? CodeQuery),
        {
            error: t('backoffice.productStocks.clear.required'),
            path: ['ProductId'],
        }
    )

type Values = z.infer<typeof schema>

export function ClearStocksDialog() {
    const [open, setOpen] = useState(false)
    const products = useProductOptions()
    const invalidate = useInvalidate()
    const { control, handleSubmit, reset } = useForm<Values>({
        defaultValues: { CodeQuery: '' },
        resolver: zodResolver(schema),
    })
    const close = (next: boolean) => {
        setOpen(next)
        if (!next) reset()
    }
    const clear = useMutation({
        meta: { silent: true },
        mutationFn: (query: Values) =>
            employeeProductStockDeleteProductStockEmployeeProductStocksProduct({
                query: { ...query, CodeQuery: query.CodeQuery || undefined },
                throwOnError: true,
            }),
        onError: error => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: async () => {
            notify({
                message: t('backoffice.productStocks.clear.success'),
                type: 'success',
            })
            close(false)
            await invalidate({
                invalidates: ['list'],
                resource: 'productStocks',
            })
        },
    })
    return (
        <CanAccess action="delete" resource="productStocks">
            <ModalDialog
                description={t('backoffice.productStocks.clear.description')}
                onOpenChange={close}
                open={open}
                title={t('backoffice.productStocks.clear.title')}
                trigger={
                    <Button variant="outline">
                        {t('backoffice.productStocks.clear.trigger')}
                    </Button>
                }>
                <form
                    className="flex flex-col gap-4"
                    noValidate
                    onSubmit={event => {
                        void handleSubmit(values => {
                            clear.mutate(values)
                        })(event)
                    }}>
                    <SelectFormField
                        control={control}
                        label={t('backoffice.productStocks.clear.product')}
                        name="ProductId"
                        options={products}
                    />
                    <TextFormField
                        control={control}
                        label={t('backoffice.productStocks.clear.code')}
                        name="CodeQuery"
                    />
                    <PendingButton
                        className="self-end"
                        isPending={clear.isPending}
                        type="submit"
                        variant="destructive">
                        {t('backoffice.productStocks.clear.submit')}
                    </PendingButton>
                </form>
            </ModalDialog>
        </CanAccess>
    )
}
