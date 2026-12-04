import type {
    EmployeeGetEmployeeByIdViewModel,
    EmployeeGetPermissionGroupsViewModel,
    EmployeeGetRoleByIdViewModel,
} from '@bishy/api'

const stamp = { createDate: '2026-04-01T09:00:00Z', status: 0 } as const

export const permissionGroups: EmployeeGetPermissionGroupsViewModel[] = [
    {
        key: 'Customer',
        name: 'Müşteri',
        permissions: [
            {
                id: 'ab000000-0000-4000-8000-000000000001',
                key: 'DisplayCustomer',
                name: 'Müşterileri listele',
                status: true,
            },
            {
                id: 'ab000000-0000-4000-8000-000000000002',
                key: 'UpdateCustomer',
                name: 'Müşteri düzenle',
                status: true,
            },
        ],
    },
    {
        key: 'Feedback',
        name: 'Geri bildirim',
        permissions: [
            {
                id: 'ab000000-0000-4000-8000-000000000003',
                key: 'DisplayFeedback',
                name: 'Geri bildirimleri listele',
                status: true,
            },
        ],
    },
]

export const roles: EmployeeGetRoleByIdViewModel[] = [
    {
        ...stamp,
        id: 'a0000000-0000-4000-8000-000000000001',
        key: 'support',
        localizations: [
            {
                ...stamp,
                description: 'Müşteri destek ekibi',
                id: 'a0100000-0000-4000-8000-000000000001',
                languageCode: 'tr',
                name: 'Destek',
            },
        ],
        permissions: [
            'ab000000-0000-4000-8000-000000000001',
            'ab000000-0000-4000-8000-000000000003',
        ],
        userType: 1,
    },
    {
        ...stamp,
        createDate: '2026-04-02T09:00:00Z',
        id: 'a0000000-0000-4000-8000-000000000002',
        key: 'admin',
        localizations: [
            {
                ...stamp,
                description: 'Tam yetkili yönetici',
                id: 'a0100000-0000-4000-8000-000000000002',
                languageCode: 'tr',
                name: 'Yönetici',
            },
        ],
        permissions: [],
        userType: 1,
    },
]

export type EmployeeRow = EmployeeGetEmployeeByIdViewModel & {
    roleId: string
    roleName: string
    userId: string
}

export const sampleEmployee: EmployeeRow = {
    ...stamp,
    dialCode: '+90',
    email: 'ali.sezer@bishy.example',
    id: 'e2000000-0000-4000-8000-000000000001',
    imageUrl: {},
    name: 'Ali',
    phone: '5557770001',
    role: {
        createDate: stamp.createDate,
        description: 'Müşteri destek ekibi',
        id: 'a0000000-0000-4000-8000-000000000001',
        key: 'support',
        name: 'Destek',
        status: 0,
        userType: 1,
    },
    roleId: 'a0000000-0000-4000-8000-000000000001',
    roleName: 'Destek',
    surname: 'Sezer',
    userId: 'd2000000-0000-4000-8000-000000000001',
}

export const employees: EmployeeRow[] = [sampleEmployee]
