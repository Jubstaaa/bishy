import type { EmployeeGetProductByIdViewModel } from '@bishy/api'

import {
    formatNumber,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { PRODUCT_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

export function ProductShow() {
    return (
        <ShowPage<EmployeeGetProductByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/products"
                    deletable
                    editable
                    id={id}
                    resource="products"
                />
            )}
            items={product => [
                {
                    label: t('backoffice.products.columns.code'),
                    value: product.code,
                },
                {
                    label: t('backoffice.products.columns.type'),
                    value: (
                        <OptionLabel
                            options={PRODUCT_TYPES}
                            value={product.type}
                        />
                    ),
                },
                {
                    label: t('backoffice.products.columns.amount'),
                    value: formatNumber(product.amount),
                },
                {
                    label: t('backoffice.products.columns.status'),
                    value: <StatusChip status={product.status} />,
                },
                ...localizedItems(product.localizations, [
                    {
                        label: t('backoffice.products.columns.name'),
                        name: 'name',
                    },
                    {
                        label: t('backoffice.products.columns.description'),
                        name: 'description',
                    },
                    {
                        image: true,
                        label: t('backoffice.products.columns.lightImage'),
                        name: 'lightImageUrl',
                    },
                    {
                        image: true,
                        label: t('backoffice.products.columns.darkImage'),
                        name: 'darkImageUrl',
                    },
                ]),
            ]}
            title={t('backoffice.products.show.title')}
        />
    )
}
