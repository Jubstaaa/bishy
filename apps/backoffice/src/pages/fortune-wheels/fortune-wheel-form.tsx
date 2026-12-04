import type { z } from 'zod'

import {
    zEmployeeCreateFortuneWheelModel,
    zEmployeeUpdateFortuneWheelModel,
} from '@bishy/api/schemas'
import {
    type FormMode,
    FormPage,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateFortuneWheelModel> &
    z.infer<typeof zEmployeeUpdateFortuneWheelModel>

const SCHEMAS = {
    create: zEmployeeCreateFortuneWheelModel,
    edit: zEmployeeUpdateFortuneWheelModel,
}

export function FortuneWheelForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: { sequence: 0 },
            mode,
            resource: 'fortuneWheels',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.fortuneWheels.${mode}.title`)}>
            <TextFormField
                control={control}
                inputMode="decimal"
                label={t('backoffice.fortuneWheels.columns.probability')}
                name="probability"
                type="number"
            />
            <TextFormField
                control={control}
                inputMode="decimal"
                label={t('backoffice.fortuneWheels.columns.amount')}
                name="amount"
                type="number"
            />
            <TextFormField
                control={control}
                inputMode="numeric"
                label={t('backoffice.fortuneWheels.columns.sequence')}
                name="sequence"
                type="number"
            />
            {mode === 'edit' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.fortuneWheels.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            ) : null}
        </FormPage>
    )
}
