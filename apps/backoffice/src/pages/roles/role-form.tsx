import type { z } from 'zod'

import { UserType } from '@bishy/api'
import {
    zEmployeeCreateRoleModel,
    zEmployeeUpdateRoleModel,
} from '@bishy/api/schemas'
import {
    CheckboxGroupFormField,
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    LocalizationFields,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'
import { useWatch } from 'react-hook-form'

import { t } from '@/copy'
import { USER_TYPES } from '@/enum-options'
import { useRolePermissions } from '@/pages/roles/use-role-permissions'

type Values = z.infer<typeof zEmployeeCreateRoleModel> &
    z.infer<typeof zEmployeeUpdateRoleModel>

const SCHEMAS = {
    create: zEmployeeCreateRoleModel,
    edit: zEmployeeUpdateRoleModel,
}

export function RoleForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                localizations: DEFAULT_LOCALIZATIONS as never,
                permissions: [],
                userType: UserType.EMPLOYEE,
            },
            mode,
            resource: 'roles',
            schemas: SCHEMAS,
        }
    )
    const userType = useWatch({ control, name: 'userType' })
    const groups = useRolePermissions(userType)
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.roles.${mode}.title`)}>
            {mode === 'create' ? (
                <>
                    <TextFormField
                        control={control}
                        label={t('backoffice.roles.columns.key')}
                        name="key"
                    />
                    <SelectFormField
                        control={control}
                        label={t('backoffice.roles.columns.userType')}
                        name="userType"
                        options={USER_TYPES}
                    />
                </>
            ) : (
                <SelectFormField
                    control={control}
                    label={t('backoffice.roles.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            )}
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t('backoffice.roles.columns.name'),
                        name: 'name',
                    },
                    {
                        label: t('backoffice.roles.columns.description'),
                        multiline: true,
                        name: 'description',
                    },
                ]}
            />
            <CheckboxGroupFormField
                control={control}
                groups={groups}
                label={t('backoffice.roles.columns.permissions')}
                name="permissions"
            />
        </FormPage>
    )
}
