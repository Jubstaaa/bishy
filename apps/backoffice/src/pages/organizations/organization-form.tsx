import type { z } from 'zod'

import {
    zEmployeeCreateOrganizationModel,
    zEmployeeUpdateOrganizationModel,
} from '@bishy/api/schemas'
import {
    type FormMode,
    FormPage,
    ImageFormField,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'
import { useSelect } from '@refinedev/core'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateOrganizationModel> &
    z.infer<typeof zEmployeeUpdateOrganizationModel>

const SCHEMAS = {
    create: zEmployeeCreateOrganizationModel,
    edit: zEmployeeUpdateOrganizationModel,
}

export function OrganizationForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {},
            mode,
            nestedIds: { organizationCategoryId: 'organizationCategory' },
            resource: 'organizations',
            schemas: SCHEMAS,
        }
    )
    const { options: organizationCategoriesOptions } = useSelect({
        optionLabel: 'title',
        optionValue: 'id',
        pagination: { pageSize: 100 },
        resource: 'organizationCategories',
    })
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.organizations.${mode}.title`)}>
            {mode === 'create' ? (
                <></>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t('backoffice.organizations.columns.status')}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <SelectFormField
                control={control}
                label={t('backoffice.organizations.columns.category')}
                name="organizationCategoryId"
                options={organizationCategoriesOptions}
            />
            <TextFormField
                control={control}
                label={t('backoffice.organizations.columns.name')}
                name="name"
            />
            <TextFormField
                control={control}
                label={t('backoffice.organizations.columns.definitionKey')}
                name="definitionKey"
            />
            <ImageFormField
                aspect={1}
                control={control}
                label={t('backoffice.organizations.columns.imageUrl')}
                name="image"
            />
        </FormPage>
    )
}
