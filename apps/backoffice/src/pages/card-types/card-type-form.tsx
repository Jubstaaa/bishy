import type { z } from 'zod'

import {
    zEmployeeCreateCardTypeModel,
    zEmployeeUpdateCardTypeModel,
} from '@bishy/api/schemas'
import {
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    LocalizationFields,
    SelectFormField,
    STATUS_OPTIONS,
    SwitchFormField,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateCardTypeModel> &
    z.infer<typeof zEmployeeUpdateCardTypeModel>

const CARD_IMAGE_ASPECT = 10 / 16

const SCHEMAS = {
    create: zEmployeeCreateCardTypeModel,
    edit: zEmployeeUpdateCardTypeModel,
}

export function CardTypeForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                isVirtual: false,
                localizations: DEFAULT_LOCALIZATIONS as never,
            },
            mode,
            resource: 'cardTypes',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.cardTypes.${mode}.title`)}>
            {mode === 'create' ? (
                <>
                    <SwitchFormField
                        control={control}
                        label={t('backoffice.cardTypes.columns.isVirtual')}
                        name="isVirtual"
                    />
                </>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t('backoffice.cardTypes.columns.status')}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <TextFormField
                control={control}
                label={t('backoffice.cardTypes.columns.productCode')}
                name="productCode"
            />
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t('backoffice.cardTypes.columns.name'),
                        name: 'name',
                    },
                    {
                        label: t('backoffice.cardTypes.columns.description'),
                        multiline: true,
                        name: 'description',
                    },
                    {
                        imageAspect: CARD_IMAGE_ASPECT,
                        label: t('backoffice.cardTypes.columns.image'),
                        name: 'image',
                    },
                ]}
            />
        </FormPage>
    )
}
