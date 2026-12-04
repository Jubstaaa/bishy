import type { ResourceProps } from '@refinedev/core'

import {
    Banknote,
    Building,
    CreditCard,
    Landmark,
    ShoppingBasket,
} from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'

export const masterMenu: ResourceProps[] = [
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
]
