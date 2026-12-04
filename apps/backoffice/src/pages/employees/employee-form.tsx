import {
    zEmployeeCreateEmployeeModel,
    zEmployeeUpdateEmployeeModel,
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

type Values = z.infer<typeof zEmployeeCreateEmployeeModel> &
    z.infer<typeof zEmployeeUpdateEmployeeModel>

const SCHEMAS = {
    create: zEmployeeCreateEmployeeModel.extend({
        password: z.string().min(1),
    }),
    edit: zEmployeeUpdateEmployeeModel.extend({
        password: z
            .string()
            .optional()
            .transform(value => value || undefined),
    }),
}

const ROLE_PAGE_SIZE = 100

export function EmployeeForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {},
            mode,
            resource: 'employees',
            schemas: SCHEMAS,
        }
    )
    const { options: roles } = useSelect({
        optionLabel: 'name',
        optionValue: 'id',
        pagination: { pageSize: ROLE_PAGE_SIZE },
        resource: 'roles',
    })
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.employees.${mode}.title`)}>
            {mode === 'create' ? (
                <TextFormField
                    control={control}
                    label={t('backoffice.employees.form.userId')}
                    name="userId"
                />
            ) : (
                <SelectFormField
                    control={control}
                    label={t('backoffice.employees.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            )}
            <SelectFormField
                control={control}
                label={t('backoffice.employees.columns.role')}
                name="roleId"
                options={roles}
            />
            <TextFormField
                autoComplete="new-password"
                control={control}
                label={t('backoffice.employees.form.password')}
                name="password"
                type="password"
            />
        </FormPage>
    )
}
