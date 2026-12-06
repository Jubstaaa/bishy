import type { z } from 'zod'

import {
    zEmployeeCreateProductStockModel,
    zEmployeeUpdateProductStockModel,
} from '@bishy/api/schemas'
import {
    type FormMode,
    FormPage,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { useProductOptions } from '@/pages/product-stocks/use-product-options'

type Values = z.infer<typeof zEmployeeCreateProductStockModel> &
    z.infer<typeof zEmployeeUpdateProductStockModel>

const SCHEMAS = {
    create: zEmployeeCreateProductStockModel,
    edit: zEmployeeUpdateProductStockModel,
}

export function ProductStockForm({ mode }: { mode: FormMode }) {
    const products = useProductOptions()
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: { amount: 1 },
            mode,
            resource: 'productStocks',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.productStocks.${mode}.title`)}>
            <SelectFormField
                control={control}
                label={t('backoffice.productStocks.columns.product')}
                name="productId"
                options={products}
            />
            {mode === 'create' ? (
                <TextFormField
                    control={control}
                    label={t('backoffice.productStocks.columns.amount')}
                    name="amount"
                    type="number"
                />
            ) : (
                <>
                    <TextFormField
                        control={control}
                        label={t('backoffice.productStocks.columns.value')}
                        name="value"
                    />
                    <SelectFormField
                        control={control}
                        label={t('backoffice.productStocks.columns.status')}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
        </FormPage>
    )
}
