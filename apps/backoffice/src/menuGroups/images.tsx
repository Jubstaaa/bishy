import type { ResourceProps } from '@refinedev/core'

import { Building, FolderTree, IdCard } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menuGroups/iconSize'

export const imagesMenu: ResourceProps[] = [
    {
        create: '/organization-categories/create',
        edit: '/organization-categories/edit/:id',
        list: '/organization-categories',
        meta: {
            icon: <FolderTree size={ICON_SIZE} />,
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
            icon: <Building size={ICON_SIZE} />,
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
            icon: <IdCard size={ICON_SIZE} />,
            label: t('backoffice.resources.cardTypes'),
        },
        name: 'cardTypes',
        show: '/card-types/show/:id',
    },
]
