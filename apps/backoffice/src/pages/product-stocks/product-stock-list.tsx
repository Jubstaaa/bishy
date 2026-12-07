import type { EmployeeGetProductStocksViewModel } from '@bishy/api'

import { employeeProductStockCreateProductStockByExcel } from '@bishy/api'
import {
    ExcelImportDialog,
    formatDateTime,
    ImageThumb,
    ResourceListPage,
    StatusChip,
    statusFilter,
} from '@bishy/dashboard'
import { createColumnHelper } from '@tanstack/react-table'

import { t } from '@/copy'
import { DELIVERY_STATUSES } from '@/enum-options'
import { OptionLabel } from '@/option-label'
import { ClearStocksDialog } from '@/pages/product-stocks/clear-stocks-dialog'

type Row = EmployeeGetProductStocksViewModel

const EXCEL_COLUMNS = ['ProductCode', 'Value'] as const

const column = createColumnHelper<Row>()

function textColumn(
    key: 'productCode' | 'productName' | 'value',
    label: string,
    filter: string
) {
    return column.accessor(key, {
        enableSorting: false,
        header: label,
        meta: { filter: { kind: 'text', label: filter } },
    })
}

const columns = [
    textColumn(
        'productName',
        t('backoffice.productStocks.columns.product'),
        t('backoffice.productStocks.filters.product')
    ),
    textColumn(
        'productCode',
        t('backoffice.productStocks.columns.productCode'),
        t('backoffice.productStocks.filters.productCode')
    ),
    column.accessor('productLightImageUrl', {
        cell: info => <ImageThumb image={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.productStocks.columns.image'),
    }),
    textColumn(
        'value',
        t('backoffice.productStocks.columns.value'),
        t('backoffice.productStocks.filters.value')
    ),
    column.accessor('customerFullName', {
        enableSorting: false,
        header: t('backoffice.productStocks.columns.customer'),
    }),
    column.accessor('deliveryStatus', {
        cell: info => (
            <OptionLabel options={DELIVERY_STATUSES} value={info.getValue()} />
        ),
        enableSorting: false,
        header: t('backoffice.productStocks.columns.deliveryStatus'),
        meta: {
            filter: {
                kind: 'select',
                label: t('backoffice.productStocks.filters.deliveryStatus'),
                options: DELIVERY_STATUSES,
            },
        },
    }),
    column.accessor('status', {
        cell: info => <StatusChip status={info.getValue()} />,
        enableSorting: false,
        header: t('backoffice.productStocks.columns.status'),
        meta: {
            filter: statusFilter(t('backoffice.productStocks.filters.status')),
        },
    }),
    column.accessor('createDate', {
        cell: info => formatDateTime(info.getValue()),
        header: t('backoffice.productStocks.columns.createDate'),
    }),
]

export function ProductStockList() {
    return (
        <ResourceListPage<Row>
            actions={
                <>
                    <ClearStocksDialog />
                    <ExcelImportDialog
                        columns={EXCEL_COLUMNS}
                        onImport={importStocks}
                        resource="productStocks"
                        title={t('backoffice.productStocks.excel.title')}
                    />
                </>
            }
            basePath="/product-stocks"
            columns={columns}
            creatable
            resource="productStocks"
            title={t('backoffice.productStocks.title')}
        />
    )
}

function importStocks(file: File) {
    return employeeProductStockCreateProductStockByExcel({
        body: { file },
        throwOnError: true,
    })
}
