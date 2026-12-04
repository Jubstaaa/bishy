import type { EmployeeGetCurrencyByIdViewModel } from '@bishy/api'

import {
    ColorSwatches,
    formatDateTime,
    ImageThumb,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { CURRENCY_TYPES } from '@/enum-options'
import { OptionLabel } from '@/option-label'

const yesNo = (value: boolean) =>
    t(value ? 'backoffice.common.yes' : 'backoffice.common.no')

export function CurrencyShow() {
    return (
        <ShowPage<EmployeeGetCurrencyByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/currencies"
                    deletable
                    editable
                    id={id}
                    resource="currencies"
                />
            )}
            items={currency => [
                {
                    label: t('backoffice.currencies.columns.accountImage'),
                    value: <ImageThumb image={currency.accountImageUrl} />,
                },
                {
                    label: t('backoffice.currencies.columns.code'),
                    value: currency.code,
                },
                {
                    label: t('backoffice.currencies.columns.type'),
                    value: (
                        <OptionLabel
                            options={CURRENCY_TYPES}
                            value={currency.type}
                        />
                    ),
                },
                {
                    label: t('backoffice.currencies.columns.pattern'),
                    value: currency.pattern,
                },
                {
                    label: t('backoffice.currencies.columns.canCreateAccount'),
                    value: yesNo(currency.canCreateAccount),
                },
                {
                    label: t('backoffice.currencies.columns.isSymbolOnRight'),
                    value: yesNo(currency.isSymbolOnRight),
                },
                {
                    label: t(
                        'backoffice.currencies.columns.accountGradientStops'
                    ),
                    value: currency.accountGradientStops.join(', '),
                },
                {
                    label: t(
                        'backoffice.currencies.columns.accountLightGradientColors'
                    ),
                    value: (
                        <ColorSwatches
                            colors={currency.accountLightGradientColors}
                        />
                    ),
                },
                {
                    label: t(
                        'backoffice.currencies.columns.accountDarkGradientColors'
                    ),
                    value: (
                        <ColorSwatches
                            colors={currency.accountDarkGradientColors}
                        />
                    ),
                },
                {
                    label: t('backoffice.currencies.columns.status'),
                    value: <StatusChip status={currency.status} />,
                },
                {
                    label: t('backoffice.currencies.columns.createDate'),
                    value: formatDateTime(currency.createDate),
                },
                ...localizedItems(currency.localizations, [
                    {
                        label: t('backoffice.currencies.columns.title'),
                        name: 'title',
                    },
                    {
                        label: t('backoffice.currencies.columns.accountTitle'),
                        name: 'accountTitle',
                    },
                    {
                        label: t('backoffice.currencies.columns.symbol'),
                        name: 'symbol',
                    },
                ]),
            ]}
            title={t('backoffice.currencies.show.title')}
        />
    )
}
