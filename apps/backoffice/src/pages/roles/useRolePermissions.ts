import { employeeRoleGetPermissionsOptions } from '@bishy/api'
import { useQuery } from '@tanstack/react-query'

export function useRolePermissions(userType: number | undefined) {
    const { data } = useQuery({
        ...employeeRoleGetPermissionsOptions({
            query: { userType: (userType ?? 1) as 0 | 1 | 2 | 3 },
        }),
    })
    const groups = (data ?? []).map(group => ({
        label: group.name,
        options: group.permissions.map(permission => ({
            label: permission.name,
            value: permission.id,
        })),
    }))
    return groups
}
