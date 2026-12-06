import type { z } from 'zod'

import {
    zEmployeeCreateSplashModel,
    zEmployeeUpdateSplashModel,
} from '@bishy/api/schemas'
import {
    DateTimeFormField,
    type FormMode,
    FormPage,
    ImageFormField,
    SelectFormField,
    STATUS_OPTIONS,
    SwitchFormField,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateSplashModel> &
    z.infer<typeof zEmployeeUpdateSplashModel>

const SPLASH_ASPECT = 9 / 21

const SCHEMAS = {
    create: zEmployeeCreateSplashModel,
    edit: zEmployeeUpdateSplashModel,
}

export function SplashForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: { image: '', onlyUseTime: false },
            mode,
            resource: 'splashes',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.splashes.${mode}.title`)}>
            <TextFormField
                control={control}
                label={t('backoffice.splashes.columns.name')}
                name="name"
            />
            <ImageFormField
                aspect={SPLASH_ASPECT}
                control={control}
                label={t('backoffice.splashes.columns.image')}
                name="image"
            />
            <DateTimeFormField
                control={control}
                label={t('backoffice.splashes.columns.startDate')}
                name="startDate"
            />
            <DateTimeFormField
                control={control}
                label={t('backoffice.splashes.columns.endDate')}
                name="endDate"
            />
            <SwitchFormField
                control={control}
                label={t('backoffice.splashes.columns.onlyUseTime')}
                name="onlyUseTime"
            />
            {mode === 'edit' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.splashes.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            ) : null}
        </FormPage>
    )
}
