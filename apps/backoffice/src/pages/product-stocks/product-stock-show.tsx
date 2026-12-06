import type { EmployeeGetProductStockByIdViewModel } from '@bishy/api'

import { RecordActions, ShowPage } from '@bishy/dashboard'

import { t } from '@/copy'
import { DELIVERY_STATUSES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Column =
    | 'customer'
    | 'customerAccountCode'
    | 'customerEmail'
    | 'customerPhone'
    | 'deliveryStatus'
    | 'product'
    | 'productCode'
    | 'value'

const label = (key: Column) => t(`backoffice.productStocks.columns.${key}`)

export function ProductStockShow() {
    return (
        <ShowPage<EmployeeGetProductStockByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/product-stocks"
                    deletable
                    editable
                    id={id}
                    resource="productStocks"
                />
            )}
            items={stock => [
                { label: label('product'), value: stock.productName },
                { label: label('productCode'), value: stock.productCode },
                { label: label('value'), value: stock.value },
                {
                    label: label('deliveryStatus'),
                    value: (
                        <OptionLabel
                            options={DELIVERY_STATUSES}
                            value={stock.deliveryStatus}
                        />
                    ),
                },
                { label: label('customer'), value: stock.customerFullName },
                {
                    label: label('customerAccountCode'),
                    value: stock.customerAccountCode,
                },
                { label: label('customerPhone'), value: stock.customerPhone },
                { label: label('customerEmail'), value: stock.customerEmail },
            ]}
            title={t('backoffice.productStocks.show.title')}
        />
    )
}
