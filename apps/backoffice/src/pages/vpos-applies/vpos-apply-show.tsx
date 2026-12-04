import type { EmployeeGetVposApplyByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    formatNumber,
    RecordActions,
    ShowPage,
} from '@bishy/dashboard'

import { t } from '@/copy'

const FIELDS = [
    'companyName',
    'taxNumber',
    'fullName',
    'phone',
    'email',
    'website',
    'address',
    'companyIndustry',
    'dailySalesVolume',
    'averageSales',
    'monthlySalesVolume',
    'minMaxProductPrice',
] as const

export function VposApplyShow() {
    return (
        <ShowPage<EmployeeGetVposApplyByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/vpos-applies"
                    id={id}
                    resource="vposApplies"
                />
            )}
            items={apply => [
                ...FIELDS.map(field => ({
                    label: t(`backoffice.vposApplies.columns.${field}`),
                    value: apply[field],
                })),
                {
                    label: t('backoffice.vposApplies.columns.isUsingVpos'),
                    value: t(
                        apply.isUsingVpos
                            ? 'backoffice.common.yes'
                            : 'backoffice.common.no'
                    ),
                },
                {
                    label: t('backoffice.vposApplies.columns.providerCompany'),
                    value: apply.providerCompany ?? '-',
                },
                {
                    label: t(
                        'backoffice.vposApplies.columns.balanceTransferDay'
                    ),
                    value: apply.balanceTransferDay,
                },
                {
                    label: t('backoffice.vposApplies.columns.vposRate'),
                    value: `% ${formatNumber(apply.vposRate)}`,
                },
                {
                    label: t('backoffice.vposApplies.columns.createDate'),
                    value: formatDateTime(apply.createDate),
                },
            ]}
            title={t('backoffice.vposApplies.show.title')}
        />
    )
}
