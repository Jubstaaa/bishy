import {
    zEmployeeCreateBrandModel,
    zEmployeeUpdateBrandModel,
} from '@bishy/api/schemas'
import {
    type FormMode,
    FormPage,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'
import { useSelect } from '@refinedev/core'
import { z } from 'zod'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateBrandModel> &
    z.infer<typeof zEmployeeUpdateBrandModel>

const SCHEMAS = {
    create: zEmployeeCreateBrandModel.extend({ password: z.string().min(1) }),
    edit: zEmployeeUpdateBrandModel.extend({
        password: z
            .string()
            .optional()
            .transform(value => value || undefined),
    }),
}

export function BrandForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {},
            mode,
            resource: 'brands',
            schemas: SCHEMAS,
        }
    )
    const { options: employeesOptions } = useSelect({
        optionLabel: 'email',
        optionValue: 'id',
        pagination: { pageSize: 100 },
        resource: 'employees',
    })
    const { options: rolesOptions } = useSelect({
        optionLabel: 'name',
        optionValue: 'id',
        pagination: { pageSize: 100 },
        resource: 'roles',
    })
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.brands.${mode}.title`)}>
            {mode === 'create' ? (
                <>
                    <TextFormField
                        control={control}
                        label={t('backoffice.brands.columns.userId')}
                        name="userId"
                    />
                    <SelectFormField
                        control={control}
                        label={t('backoffice.brands.columns.employee')}
                        name="employeeId"
                        options={employeesOptions}
                    />
                </>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t('backoffice.brands.columns.status')}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <SelectFormField
                control={control}
                label={t('backoffice.brands.columns.role')}
                name="roleId"
                options={rolesOptions}
            />
            <TextFormField
                control={control}
                label={t('backoffice.brands.columns.title')}
                name="title"
            />
            <TextFormField
                autoComplete="new-password"
                control={control}
                label={t('backoffice.brands.columns.password')}
                name="password"
                type="password"
            />
        </FormPage>
    )
}
