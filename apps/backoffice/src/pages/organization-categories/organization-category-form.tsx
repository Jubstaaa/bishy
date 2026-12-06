import type { z } from 'zod'

import {
    zEmployeeCreateOrganizationCategoryModel,
    zEmployeeUpdateOrganizationCategoryModel,
} from '@bishy/api/schemas'
import {
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    ImageFormField,
    LocalizationFields,
    SelectFormField,
    STATUS_OPTIONS,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateOrganizationCategoryModel> &
    z.infer<typeof zEmployeeUpdateOrganizationCategoryModel>

const SCHEMAS = {
    create: zEmployeeCreateOrganizationCategoryModel,
    edit: zEmployeeUpdateOrganizationCategoryModel,
}

export function OrganizationCategoryForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: { localizations: DEFAULT_LOCALIZATIONS as never },
            mode,
            resource: 'organizationCategories',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.organizationCategories.${mode}.title`)}>
            {mode === 'create' ? (
                <></>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t(
                            'backoffice.organizationCategories.columns.status'
                        )}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <ImageFormField
                aspect={1}
                control={control}
                label={t(
                    'backoffice.organizationCategories.columns.lightImageUrl'
                )}
                name="lightImage"
            />
            <ImageFormField
                aspect={1}
                control={control}
                label={t(
                    'backoffice.organizationCategories.columns.darkImageUrl'
                )}
                name="darkImage"
            />
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t(
                            'backoffice.organizationCategories.columns.title'
                        ),
                        name: 'title',
                    },
                ]}
            />
        </FormPage>
    )
}
