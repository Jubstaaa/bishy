import type { z } from 'zod'

import { EntityPlatformType, UserType } from '@bishy/api'
import {
    zEmployeeCreateFaqModel,
    zEmployeeUpdateFaqModel,
} from '@bishy/api/schemas'
import {
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    LocalizationFields,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { PLATFORM_TYPES, USER_TYPES } from '@/enum-options'

type Values = z.infer<typeof zEmployeeUpdateFaqModel>

const SCHEMAS = {
    create: zEmployeeCreateFaqModel,
    edit: zEmployeeUpdateFaqModel,
}

export function FaqForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                localizations: DEFAULT_LOCALIZATIONS as never,
                platformType: EntityPlatformType.ALL,
                sequence: 0,
                userType: UserType.CUSTOMER,
            },
            mode,
            resource: 'faqs',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.faqs.${mode}.title`)}>
            <SelectFormField
                control={control}
                label={t('backoffice.faqs.columns.userType')}
                name="userType"
                options={USER_TYPES}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.faqs.columns.platformType')}
                name="platformType"
                options={PLATFORM_TYPES}
            />
            <TextFormField
                control={control}
                inputMode="numeric"
                label={t('backoffice.faqs.columns.sequence')}
                name="sequence"
                type="number"
            />
            {mode === 'edit' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.faqs.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            ) : null}
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t('backoffice.faqs.columns.question'),
                        name: 'question',
                    },
                    {
                        label: t('backoffice.faqs.columns.answer'),
                        multiline: true,
                        name: 'answer',
                    },
                ]}
            />
        </FormPage>
    )
}
