import type { EmployeeGetRoleByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { USER_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'
import { useRolePermissions } from '@/pages/roles/use-role-permissions'

export function RoleShow() {
    return (
        <ShowPage<EmployeeGetRoleByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/roles"
                    deletable
                    editable
                    id={id}
                    resource="roles"
                />
            )}
            items={role => [
                { label: t('backoffice.roles.columns.key'), value: role.key },
                {
                    label: t('backoffice.roles.columns.userType'),
                    value: (
                        <OptionLabel
                            options={USER_TYPES}
                            value={role.userType}
                        />
                    ),
                },
                {
                    label: t('backoffice.roles.columns.status'),
                    value: <StatusChip status={role.status} />,
                },
                {
                    label: t('backoffice.roles.columns.createDate'),
                    value: formatDateTime(role.createDate),
                },
                ...localizedItems(role.localizations, [
                    {
                        label: t('backoffice.roles.columns.name'),
                        name: 'name',
                    },
                    {
                        label: t('backoffice.roles.columns.description'),
                        name: 'description',
                    },
                ]),
                {
                    label: t('backoffice.roles.columns.permissions'),
                    value: (
                        <PermissionNames
                            ids={role.permissions}
                            userType={role.userType}
                        />
                    ),
                },
            ]}
            title={t('backoffice.roles.show.title')}
        />
    )
}

function PermissionNames({
    ids,
    userType,
}: {
    ids: string[]
    userType: number
}) {
    const names = useRolePermissions(userType)
        .flatMap(group => group.options)
        .filter(option => ids.includes(option.value))
        .map(option => option.label)
    return <>{names.length > 0 ? names.join(', ') : '-'}</>
}
