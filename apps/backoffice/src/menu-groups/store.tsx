import { Coins, ShoppingBag, Store, Warehouse } from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'
import { menuGroup } from '@/menu-groups/menu-group'

export const storeMenu = menuGroup(
    'storeGroup',
    {
        icon: <ShoppingBag size={ICON_SIZE} />,
        label: t('backoffice.menuGroups.store'),
    },
    [
        {
            create: '/products/create',
            edit: '/products/edit/:id',
            list: '/products',
            meta: {
                icon: <Store size={ICON_SIZE} />,
                label: t('backoffice.products.title'),
            },
            name: 'products',
            show: '/products/show/:id',
        },
        {
            create: '/product-stocks/create',
            edit: '/product-stocks/edit/:id',
            list: '/product-stocks',
            meta: {
                icon: <Warehouse size={ICON_SIZE} />,
                label: t('backoffice.productStocks.title'),
            },
            name: 'productStocks',
            show: '/product-stocks/show/:id',
        },
        {
            create: '/currencies/create',
            edit: '/currencies/edit/:id',
            list: '/currencies',
            meta: {
                icon: <Coins size={ICON_SIZE} />,
                label: t('backoffice.currencies.title'),
            },
            name: 'currencies',
            show: '/currencies/show/:id',
        },
    ]
)
