import type { EmployeeGetCardTypeByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function CardTypeShow() {
    return (
        <ShowPage<EmployeeGetCardTypeByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/card-types"
                    deletable
                    editable
                    id={id}
                    resource="cardTypes"
                />
            )}
            items={record => [
                {
                    label: t('backoffice.cardTypes.columns.productCode'),
                    value: record.productCode,
                },
                {
                    label: t('backoffice.cardTypes.columns.isVirtual'),
                    value: t(
                        record.isVirtual
                            ? 'backoffice.common.yes'
                            : 'backoffice.common.no'
                    ),
                },
                {
                    label: t('backoffice.cardTypes.columns.status'),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t('backoffice.cardTypes.columns.createDate'),
                    value: formatDateTime(record.createDate),
                },
                ...localizedItems(record.localizations, [
                    {
                        label: t('backoffice.cardTypes.columns.name'),
                        name: 'name',
                    },
                    {
                        label: t('backoffice.cardTypes.columns.description'),
                        name: 'description',
                    },
                ]),
            ]}
            title={t('backoffice.cardTypes.show.title')}
        />
    )
}
