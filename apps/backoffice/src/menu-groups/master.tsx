import type { ResourceProps } from '@refinedev/core'

import {
    Bank,
    BankNote01,
    Building02,
    CreditCard01,
    ShoppingBag02,
} from '@untitledui/icons'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/iconSize'

export const masterMenu: ResourceProps[] = [
    {
        create: '/banks/create',
        edit: '/banks/edit/:id',
        list: '/banks',
        meta: {
            icon: <Bank size={ICON_SIZE} />,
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
            icon: <CreditCard01 size={ICON_SIZE} />,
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
            icon: <BankNote01 size={ICON_SIZE} />,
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
            icon: <ShoppingBag02 size={ICON_SIZE} />,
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
            icon: <Building02 size={ICON_SIZE} />,
            label: t('backoffice.resources.corporates'),
        },
        name: 'corporates',
        show: '/corporates/show/:id',
    },
]
