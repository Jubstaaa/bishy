import type { z } from 'zod'

import { EntityStatus, ProductType } from '@bishy/api'
import {
    zEmployeeCreateProductModel,
    zEmployeeUpdateProductModel,
} from '@bishy/api/schemas'
import {
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    LocalizationFields,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { PRODUCT_TYPES } from '@/enum-options'

type Values = z.infer<typeof zEmployeeCreateProductModel> &
    z.infer<typeof zEmployeeUpdateProductModel>

const IMAGE_ASPECT = 16 / 9

const SCHEMAS = {
    create: zEmployeeCreateProductModel,
    edit: zEmployeeUpdateProductModel,
}

const LOCALIZED = [
    { label: t('backoffice.products.columns.name'), name: 'name' },
    {
        label: t('backoffice.products.columns.description'),
        multiline: true,
        name: 'description',
    },
    {
        imageAspect: IMAGE_ASPECT,
        label: t('backoffice.products.columns.lightImage'),
        name: 'lightImage',
    },
    {
        imageAspect: IMAGE_ASPECT,
        label: t('backoffice.products.columns.darkImage'),
        name: 'darkImage',
    },
]

export function ProductForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                localizations: DEFAULT_LOCALIZATIONS as never,
                status: EntityStatus.ACTIVE,
                type: ProductType.PHYSICAL,
            },
            mode,
            resource: 'products',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.products.${mode}.title`)}>
            <TextFormField
                control={control}
                label={t('backoffice.products.columns.code')}
                name="code"
            />
            <TextFormField
                control={control}
                label={t('backoffice.products.columns.amount')}
                name="amount"
                type="number"
            />
            <SelectFormField
                control={control}
                label={t('backoffice.products.columns.type')}
                name="type"
                options={PRODUCT_TYPES}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.products.columns.status')}
                name="status"
                options={STATUS_OPTIONS}
            />
            <LocalizationFields control={control} fields={LOCALIZED} />
        </FormPage>
    )
}
