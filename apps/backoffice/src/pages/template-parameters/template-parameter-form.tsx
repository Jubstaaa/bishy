import {
    zEmployeeCreateTemplateParameterModel,
    zEmployeeUpdateTemplateParameterModel,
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
import { z } from 'zod'

import { t } from '@/copy'
import { FIELD_TYPES } from '@/enum-options'

type Values = z.infer<typeof zEmployeeCreateTemplateParameterModel> &
    z.infer<typeof zEmployeeUpdateTemplateParameterModel>

const SCHEMAS = {
    create: zEmployeeCreateTemplateParameterModel.extend({
        tag: z.string().min(1),
    }),
    edit: zEmployeeUpdateTemplateParameterModel,
}

export function TemplateParameterForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                fieldType: 0,
                localizations: DEFAULT_LOCALIZATIONS as never,
            },
            mode,
            resource: 'templateParameters',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.templateParameters.${mode}.title`)}>
            {mode === 'create' ? (
                <>
                    <TextFormField
                        control={control}
                        label={t('backoffice.templateParameters.columns.tag')}
                        name="tag"
                    />
                </>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t(
                            'backoffice.templateParameters.columns.status'
                        )}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <TextFormField
                control={control}
                label={t('backoffice.templateParameters.columns.databaseField')}
                name="databaseField"
            />
            <SelectFormField
                control={control}
                label={t('backoffice.templateParameters.columns.fieldType')}
                name="fieldType"
                options={FIELD_TYPES}
            />
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t('backoffice.templateParameters.columns.name'),
                        name: 'name',
                    },
                ]}
            />
        </FormPage>
    )
}
