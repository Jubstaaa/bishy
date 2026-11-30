import type { EmployeeGetFortuneWheelByIdViewModel } from '@bishy/api'

import { RecordActions, ShowPage } from '@bishy/dashboard'

import { t } from '@/copy'
import { FORTUNE_WHEEL_TYPES } from '@/enumOptions'
import { OptionLabel } from '@/OptionLabel'

export function FortuneWheelShow() {
    return (
        <ShowPage<EmployeeGetFortuneWheelByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/fortune-wheels"
                    deletable
                    editable
                    id={id}
                    resource="fortuneWheels"
                />
            )}
            items={wheel => [
                {
                    label: t('backoffice.fortuneWheels.columns.type'),
                    value: (
                        <OptionLabel
                            options={FORTUNE_WHEEL_TYPES}
                            value={wheel.type}
                        />
                    ),
                },
                {
                    label: t('backoffice.fortuneWheels.columns.probability'),
                    value: wheel.probability,
                },
                {
                    label: t('backoffice.fortuneWheels.columns.amount'),
                    value: wheel.amount,
                },
                {
                    label: t('backoffice.fortuneWheels.columns.sequence'),
                    value: wheel.sequence,
                },
            ]}
            title={t('backoffice.fortuneWheels.show.title')}
        />
    )
}
