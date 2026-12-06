import type { z } from 'zod'

import { EntityPlatformType, FeedbackTemplateType, UserType } from '@bishy/api'
import {
    zEmployeeCreateFeedbackTemplateModel,
    zEmployeeUpdateFeedbackTemplateModel,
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
import {
    FEEDBACK_TEMPLATE_TYPES,
    PLATFORM_TYPES,
    USER_TYPES,
} from '@/enum-options'

type Values = z.infer<typeof zEmployeeUpdateFeedbackTemplateModel>

const SCHEMAS = {
    create: zEmployeeCreateFeedbackTemplateModel,
    edit: zEmployeeUpdateFeedbackTemplateModel,
}

export function FeedbackTemplateForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                localizations: DEFAULT_LOCALIZATIONS as never,
                platformType: EntityPlatformType.ALL,
                sequence: 0,
                type: FeedbackTemplateType.IN_APP,
                userType: UserType.CUSTOMER,
            },
            mode,
            resource: 'feedbackTemplates',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.feedbackTemplates.${mode}.title`)}>
            <SelectFormField
                control={control}
                label={t('backoffice.feedbackTemplates.columns.userType')}
                name="userType"
                options={USER_TYPES}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.feedbackTemplates.columns.platformType')}
                name="platformType"
                options={PLATFORM_TYPES}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.feedbackTemplates.columns.type')}
                name="type"
                options={FEEDBACK_TEMPLATE_TYPES}
            />
            <TextFormField
                control={control}
                inputMode="numeric"
                label={t('backoffice.feedbackTemplates.columns.sequence')}
                name="sequence"
                type="number"
            />
            {mode === 'edit' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.feedbackTemplates.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            ) : null}
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t('backoffice.feedbackTemplates.columns.title'),
                        name: 'title',
                    },
                    {
                        label: t(
                            'backoffice.feedbackTemplates.columns.message'
                        ),
                        multiline: true,
                        name: 'message',
                    },
                    {
                        label: t(
                            'backoffice.feedbackTemplates.columns.response'
                        ),
                        multiline: true,
                        name: 'response',
                    },
                ]}
            />
        </FormPage>
    )
}
