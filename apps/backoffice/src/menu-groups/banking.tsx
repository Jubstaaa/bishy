import {
    Banknote,
    Building,
    Building2,
    CreditCard,
    Folder,
    IdCard,
    Landmark,
    ShoppingBasket,
} from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'
import { menuGroup } from '@/menu-groups/menu-group'

export const bankingMenu = menuGroup(
    'bankingGroup',
    {
        icon: <Landmark size={ICON_SIZE} />,
        label: t('backoffice.menuGroups.banking'),
    },
    [
        {
            create: '/banks/create',
            edit: '/banks/edit/:id',
            list: '/banks',
            meta: {
                icon: <Landmark size={ICON_SIZE} />,
                label: t('backoffice.resources.banks'),
            },
            name: 'banks',
            show: '/banks/show/:id',
        },
        {
            create: '/bank-bins/create',
            edit: '/bank-bins/edit/:id',
            list: '/bank-bins',
            meta: {
                icon: <CreditCard size={ICON_SIZE} />,
                label: t('backoffice.resources.bankBins'),
            },
            name: 'bankBins',
            show: '/bank-bins/show/:id',
        },
        {
            create: '/contracted-bank-accounts/create',
            edit: '/contracted-bank-accounts/edit/:id',
            list: '/contracted-bank-accounts',
            meta: {
                icon: <Banknote size={ICON_SIZE} />,
                label: t('backoffice.resources.contractedBankAccounts'),
            },
            name: 'contractedBankAccounts',
            show: '/contracted-bank-accounts/show/:id',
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
        {
            create: '/brands/create',
            edit: '/brands/edit/:id',
            list: '/brands',
            meta: {
                icon: <ShoppingBasket size={ICON_SIZE} />,
                label: t('backoffice.resources.brands'),
            },
            name: 'brands',
            show: '/brands/show/:id',
        },
        {
            create: '/corporates/create',
            edit: '/corporates/edit/:id',
            list: '/corporates',
            meta: {
                icon: <Building size={ICON_SIZE} />,
                label: t('backoffice.resources.corporates'),
            },
            name: 'corporates',
            show: '/corporates/show/:id',
        },
        {
            create: '/organizations/create',
            edit: '/organizations/edit/:id',
            list: '/organizations',
            meta: {
                icon: <Building2 size={ICON_SIZE} />,
                label: t('backoffice.resources.organizations'),
            },
            name: 'organizations',
            show: '/organizations/show/:id',
        },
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
    ]
)
