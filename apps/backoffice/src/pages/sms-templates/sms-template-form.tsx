import type { z } from 'zod'

import { UserType } from '@bishy/api'
import {
    zEmployeeCreateSmsTemplateModel,
    zEmployeeUpdateSmsTemplateModel,
} from '@bishy/api/schemas'
import {
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    LocalizationFields,
    SelectFormField,
    STATUS_OPTIONS,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { USER_TYPES } from '@/enum-options'

type Values = z.infer<typeof zEmployeeUpdateSmsTemplateModel>

const SCHEMAS = {
    create: zEmployeeCreateSmsTemplateModel,
    edit: zEmployeeUpdateSmsTemplateModel,
}

export function SmsTemplateForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                localizations: DEFAULT_LOCALIZATIONS as never,
                userType: UserType.CUSTOMER,
            },
            mode,
            resource: 'smsTemplates',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.smsTemplates.${mode}.title`)}>
            <SelectFormField
                control={control}
                label={t('backoffice.smsTemplates.columns.userType')}
                name="userType"
                options={USER_TYPES}
            />
            {mode === 'edit' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.smsTemplates.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            ) : null}
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t('backoffice.smsTemplates.columns.content'),
                        multiline: true,
                        name: 'content',
                    },
                ]}
            />
        </FormPage>
    )
}
