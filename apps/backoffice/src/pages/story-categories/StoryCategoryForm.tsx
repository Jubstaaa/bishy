import type { z } from 'zod'

import {
    zEmployeeCreateStoryCategoryModel,
    zEmployeeUpdateStoryCategoryModel,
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

type Values = z.infer<typeof zEmployeeUpdateStoryCategoryModel>

const SCHEMAS = {
    create: zEmployeeCreateStoryCategoryModel,
    edit: zEmployeeUpdateStoryCategoryModel,
}

export function StoryCategoryForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                localizations: DEFAULT_LOCALIZATIONS as never,
                sequence: 0,
            },
            mode,
            resource: 'storyCategories',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.storyCategories.${mode}.title`)}>
            <TextFormField
                control={control}
                inputMode="numeric"
                label={t('backoffice.storyCategories.columns.sequence')}
                name="sequence"
                type="number"
            />
            {mode === 'edit' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.storyCategories.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            ) : null}
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t('backoffice.storyCategories.columns.title'),
                        name: 'title',
                    },
                    {
                        image: true,
                        label: t(
                            'backoffice.storyCategories.columns.lightImage'
                        ),
                        name: 'lightImage',
                    },
                    {
                        image: true,
                        label: t(
                            'backoffice.storyCategories.columns.darkImage'
                        ),
                        name: 'darkImage',
                    },
                ]}
            />
        </FormPage>
    )
}
