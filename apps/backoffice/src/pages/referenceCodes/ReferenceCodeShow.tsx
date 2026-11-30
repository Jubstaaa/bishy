import type { EmployeeGetReferenceCodeByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    formatMoney,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function ReferenceCodeShow() {
    return (
        <ShowPage<EmployeeGetReferenceCodeByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/reference-codes"
                    deletable
                    editable
                    id={id}
                    resource="referenceCodes"
                />
            )}
            items={code => [
                {
                    label: t('backoffice.referenceCodes.columns.code'),
                    value: code.code,
                },
                {
                    label: t(
                        'backoffice.referenceCodes.columns.referrerAmount'
                    ),
                    value: formatMoney(code.referrerAmount),
                },
                {
                    label: t(
                        'backoffice.referenceCodes.columns.referredAmount'
                    ),
                    value: formatMoney(code.referredAmount),
                },
                {
                    label: t('backoffice.referenceCodes.columns.isDefault'),
                    value: t(
                        code.isDefault
                            ? 'backoffice.common.yes'
                            : 'backoffice.common.no'
                    ),
                },
                {
                    label: t('backoffice.referenceCodes.columns.status'),
                    value: <StatusChip status={code.status} />,
                },
                {
                    label: t('backoffice.referenceCodes.columns.createDate'),
                    value: formatDateTime(code.createDate),
                },
            ]}
            title={t('backoffice.referenceCodes.show.title')}
        />
    )
}
