import type { EmployeeGetProductPurchaseHistoriesViewModel } from '@bishy/api'

import {
    formatDateTime,
    formatNumber,
    ImageThumb,
    ResourceListPage,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { useCustomer } from '@/pages/customers/use-customer'

type Purchase = EmployeeGetProductPurchaseHistoriesViewModel

const column = createColumnHelper<Purchase>()

const columns = [
    column.accessor('lightImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.products.columns.lightImage'),
    }),
    column.accessor('name', {
        enableSorting: false,
        header: t('backoffice.customerTabs.purchaseHistories.name'),
    }),
    column.accessor('purchaseAmount', {
        cell: info => formatNumber(info.getValue()),
        enableSorting: false,
        header: t('backoffice.customerTabs.purchaseHistories.purchaseAmount'),
    }),
    column.accessor('purchaseDate', {
        cell: info => formatDateTime(info.getValue()),
        enableSorting: false,
        header: t('backoffice.customerTabs.purchaseHistories.purchaseDate'),
    }),
]

export function CustomerPurchaseHistories() {
    const { id } = useCustomer()
    return (
        <ResourceListPage<Purchase>
            columns={columns}
            embedded
            resource="customerPurchaseHistories"
            scope={{ field: 'customerId', value: id }}
            title={t('backoffice.customers.tabs.purchaseHistories')}
        />
    )
}
