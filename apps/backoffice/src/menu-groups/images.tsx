import type { ResourceProps } from '@refinedev/core'

import { Building01, Folder, Passport } from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const imagesMenu: ResourceProps[] = [
    {
        create: '/organization-categories/create',
        edit: '/organization-categories/edit/:id',
        list: '/organization-categories',
        meta: {
            icon: <Folder size={ICON_SIZE} />,
            label: t('backoffice.resources.organizationCategories'),
        },
        name: 'organizationCategories',
        show: '/organization-categories/show/:id',
    },
    {
        create: '/organizations/create',
        edit: '/organizations/edit/:id',
        list: '/organizations',
        meta: {
            icon: <Building01 size={ICON_SIZE} />,
            label: t('backoffice.resources.organizations'),
        },
        name: 'organizations',
        show: '/organizations/show/:id',
    },
    {
        create: '/card-types/create',
        edit: '/card-types/edit/:id',
        list: '/card-types',
        meta: {
            icon: <Passport size={ICON_SIZE} />,
            label: t('backoffice.resources.cardTypes'),
        },
        name: 'cardTypes',
        show: '/card-types/show/:id',
    },
]
