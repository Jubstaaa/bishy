import {
    zEmployeeCreateCorporateModel,
    zEmployeeUpdateCorporateModel,
} from '@bishy/api/schemas'
import {
    type FormMode,
    FormPage,
    keptPasswordSchema,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'
import { useSelect } from '@refinedev/core'
import { z } from 'zod'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateCorporateModel> &
    z.infer<typeof zEmployeeUpdateCorporateModel>

const SCHEMAS = {
    create: zEmployeeCreateCorporateModel.extend({
        password: z.string().min(1),
    }),
    edit: zEmployeeUpdateCorporateModel.extend({
        password: keptPasswordSchema,
    }),
}

export function CorporateForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {},
            mode,
            nestedIds: { roleId: 'role' },
            resource: 'corporates',
            schemas: SCHEMAS,
        }
    )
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
            title={t(`backoffice.corporates.${mode}.title`)}>
            {mode === 'create' ? (
                <>
                    <TextFormField
                        control={control}
                        label={t('backoffice.corporates.columns.userId')}
                        name="userId"
                    />
                    <TextFormField
                        control={control}
                        label={t('backoffice.corporates.columns.veParaUserId')}
                        name="veParaUserId"
                    />
                    <TextFormField
                        control={control}
                        label={t('backoffice.corporates.columns.accountCode')}
                        name="accountCode"
                    />
                </>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t('backoffice.corporates.columns.status')}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <SelectFormField
                control={control}
                label={t('backoffice.corporates.columns.role')}
                name="roleId"
                options={rolesOptions}
            />
            <TextFormField
                control={control}
                label={t('backoffice.corporates.columns.name')}
                name="name"
            />
            <TextFormField
                control={control}
                label={t('backoffice.corporates.columns.displayName')}
                name="displayName"
            />
            <TextFormField
                autoComplete="new-password"
                control={control}
                label={t('backoffice.corporates.columns.password')}
                name="password"
                type="password"
            />
        </FormPage>
    )
}
